
/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
import 'dotenv/config';
import express from 'express';
import { GoogleAuth } from 'google-auth-library';
import fetch from 'node-fetch';
import rateLimit from 'express-rate-limit';
import { initializeApp as initializeFirebaseAdmin } from 'firebase-admin/app';
import { getAppCheck } from 'firebase-admin/app-check';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const app = express();

// ---- Abuse-protection limits (this is a public site: anyone can reach /api-proxy) ----
// Max request body accepted by the backend (the chat sends ~2 KB).
const MAX_REQUEST_BODY = '32kb';
// Hard cap on tokens Gemini may generate per reply (enforced server-side, whatever the client asks for).
const MAX_OUTPUT_TOKENS = 1024;
// Only this model may be called through the proxy.
const ALLOWED_MODELS = new Set(['gemini-3.5-flash-lite']);
const ALLOWED_API_VERSIONS = new Set(['v1', 'v1beta1']);
// Per-IP and global request budgets per 15 min (counted per Cloud Run instance, in memory).
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_PER_IP = 40;
const RATE_LIMIT_GLOBAL = 120;
// Extra browser origins allowed to call /api-proxy (comma-separated). Same-origin is always allowed.
const ALLOWED_ORIGINS = new Set((process?.env?.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean));

// Firebase App Check (invisible reCAPTCHA; visitors never sign in).
//   off     = not checked (default, used for local development)
//   monitor = tokens are verified and problems are logged, but nobody is blocked
//   enforce = requests without a valid token are rejected with 403
const APP_CHECK_MODE = (process?.env?.APP_CHECK_MODE || 'off').toLowerCase();

app.use(express.json({limit: MAX_REQUEST_BODY}));

// Cloud Run injects PORT and requires listening on 0.0.0.0; locally we stay on 127.0.0.1:5000.
const PORT = process?.env?.PORT || process?.env?.API_BACKEND_PORT || 5000;
const API_BACKEND_HOST = process?.env?.API_BACKEND_HOST || (process?.env?.PORT ? "0.0.0.0" : "127.0.0.1");

const GOOGLE_CLOUD_LOCATION = process?.env?.GOOGLE_CLOUD_LOCATION;
const GOOGLE_CLOUD_PROJECT = process?.env?.GOOGLE_CLOUD_PROJECT;
if (!GOOGLE_CLOUD_PROJECT || !GOOGLE_CLOUD_LOCATION) {
  console.error("Error: Environment variables GOOGLE_CLOUD_PROJECT and GOOGLE_CLOUD_LOCATION must be set.");
  process.exit(1);
}

// Number of proxies in front of this server whose X-Forwarded-For entries we trust.
// Cloud Run alone = 1. Behind Firebase Hosting or a load balancer it may be higher (check with DEBUG_PROXY=1).
// Wrong values make every visitor share one rate-limit bucket, or let clients spoof their IP.
app.set('trust proxy', Number(process?.env?.TRUST_PROXY_HOPS) || 1);
if (process?.env?.DEBUG_PROXY === '1') {
  // Temporary diagnostic: log forwarding headers of /api-proxy calls. Leave unset in normal operation.
  app.use('/api-proxy', (req, res, next) => {
    console.log('[DebugProxy] xff=' + JSON.stringify(req.headers['x-forwarded-for']) + ' ip=' + req.ip + ' host=' + req.headers.host + ' xfh=' + req.headers['x-forwarded-host'] + ' origin=' + req.headers.origin);
    next();
  });
}

// IMPORTANT: Rate limiting protects your Vertex AI budget from abuse. Do not remove it.
// Order matters: origin check first (so junk requests don't use up quota), then per-IP, then global.
// Client IP comes from X-Forwarded-For using TRUST_PROXY_HOPS (2 = Cloud Run + Firebase Hosting). A caller hitting the
// run.app URL directly can forge extra X-Forwarded-For entries to dodge the per-IP limit; the global limit, quotas,
// token cap and budget alert are the backstop for that.
function sameOriginOnly(req, res, next) {
  const origin = req.headers.origin;
  let ok = false;
  if (origin) {
    if (ALLOWED_ORIGINS.has(origin)) ok = true;
    else { try { ok = new URL(origin).host === req.headers.host; } catch { ok = false; } }
  }
  // NOTE: Origin can be forged by non-browser clients. This only stops other websites from
  // embedding this API; it is not authentication. Real protection = limits below + quotas + budget.
  if (!ok) return res.status(403).json({ error: 'Forbidden', message: 'Requests must come from this website.' });
  next();
}
let appCheckService = null;
function getAppCheckService() {
  if (!appCheckService) {
    appCheckService = getAppCheck(initializeFirebaseAdmin({ projectId: GOOGLE_CLOUD_PROJECT }));
  }
  return appCheckService;
}

async function appCheckGuard(req, res, next) {
  if (APP_CHECK_MODE !== 'monitor' && APP_CHECK_MODE !== 'enforce') return next();
  const token = req.headers['x-firebase-appcheck'];
  let problem = null;
  if (!token || typeof token !== 'string') {
    problem = 'missing App Check token';
  } else {
    try {
      await getAppCheckService().verifyToken(token);
    } catch (err) {
      // Invalid/expired token => problem. Our own errors (network, misconfiguration) must not take the chat down.
      const invalid = err?.code === 'app-check/invalid-argument' || err?.code === 'app-check/invalid-token' || /decoding|signature|expired|audience|issuer|jwt/i.test(err?.message || '');
      if (invalid) problem = 'invalid App Check token';
      else console.error('[AppCheck] verification unavailable, allowing request:', err?.code || err?.message);
    }
  }
  if (problem) {
    console.warn(`[AppCheck] ${problem} (mode=${APP_CHECK_MODE})`);
    if (APP_CHECK_MODE === 'enforce') {
      return res.status(403).json({ error: 'Forbidden', message: 'App Check verification failed.' });
    }
  }
  next();
}

const rateLimitedMessage = {
  error: 'Too many requests',
  message: 'You have exceeded the request limit, please try again later.'
};
const ipLimiter = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MS,
  limit: RATE_LIMIT_PER_IP,
  standardHeaders: true,
  legacyHeaders: false,
  message: rateLimitedMessage,
});
const globalLimiter = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MS,
  limit: RATE_LIMIT_GLOBAL,
  keyGenerator: () => 'global',
  standardHeaders: false,
  legacyHeaders: false,
  message: rateLimitedMessage,
});
app.use('/api-proxy', sameOriginOnly, appCheckGuard, ipLimiter, globalLimiter);

const API_CLIENT_MAP = [
 {
    name: "VertexGenAi:generateContent",
    patternForProxy: "https://aiplatform.googleapis.com/{{version}}/publishers/google/models/{{model}}:generateContent",
    getApiEndpoint: (context, params) => {
      return `https://aiplatform.clients6.google.com/${params['version']}/projects/${context.projectId}/locations/${context.region}/publishers/google/models/${params['model']}:generateContent`;
    },
    getLinkedResourceName: null,
    bodyPolicy: "generate_content",
    isStreaming: false,
    transformFn: null,
  },
 {
    name: "VertexGenAi:streamGenerateContent",
    patternForProxy: "https://aiplatform.googleapis.com/{{version}}/publishers/google/models/{{model}}:streamGenerateContent",
    getApiEndpoint: (context, params) => {
      return `https://aiplatform.clients6.google.com/${params['version']}/projects/${context.projectId}/locations/${context.region}/publishers/google/models/${params['model']}:streamGenerateContent`;
    },
    getLinkedResourceName: null,
    bodyPolicy: "generate_content",
    isStreaming: true,
    transformFn: (response) => {
        let normalizedResponse = response.trim();
        while (normalizedResponse.startsWith(',') || normalizedResponse.startsWith('[')) {
          normalizedResponse = normalizedResponse.substring(1).trim();
        }
        while (normalizedResponse.endsWith(',') || normalizedResponse.endsWith(']')) {
          normalizedResponse = normalizedResponse.substring(0, normalizedResponse.length - 1).trim();
        }

        if (!normalizedResponse.length) {
          return {result: null, inProgress: false};
        }

        if (!normalizedResponse.endsWith('}')) {
          return {result: normalizedResponse, inProgress: true};
        }

        try {
          const parsedResponse = JSON.parse(`${normalizedResponse}`);
          const transformedResponse = `data: ${JSON.stringify(parsedResponse)}\n\n`;
          return {result: transformedResponse, inProgress: false};
        } catch (error) {
          throw new Error(`Failed to parse response: ${error}.`);
        }
    },
  },
].map((client) => ({ ...client, patternInfo: parsePattern(client.patternForProxy) }));

// IMPORTANT: Vertex AI Studio SSRF Protection
// The set below is the exhaustive allow-list of upstream hostnames this
// proxy may forward authenticated requests to. It is sourced at code
// generation time from the RestApiClient.getAllowedUpstreamHosts() of every
// client embedded in API_CLIENT_MAP. Removing, weakening, or widening this
// check (for example, by adding wildcards or computing entries from request
// data) re-introduces the SSRF vulnerability that allows the deployed
// service account's OAuth access token to be exfiltrated to an
// attacker-controlled host.
const ALLOWED_UPSTREAM_HOSTS = new Set([
  "aiplatform.clients6.google.com",
]);

const ALLOWED_LINKED_RESOURCES = new Set();

const WEB_SOCKET_BODY_POLICY = "live_bidi";

const ALLOWED_GENERATE_CONTENT_ROOT_FIELDS = new Set(["contents", "generationConfig", "generation_config", "labels", "model", "safetySettings", "safety_settings", "systemInstruction", "system_instruction", "toolConfig", "tool_config", "tools"]);
const ALLOWED_CONTENT_FIELDS = new Set(["parts", "role"]);
const ALLOWED_PART_FIELDS = new Set(["codeExecutionResult", "code_execution_result", "executableCode", "executable_code", "functionCall", "function_call", "functionResponse", "function_response", "inlineData", "inline_data", "text", "thought", "thoughtSignature", "thought_signature", "videoMetadata", "video_metadata"]);
const ALLOWED_TOOL_FIELDS = new Set(["codeExecution", "code_execution", "enterpriseWebSearch", "enterprise_web_search", "functionDeclarations", "function_declarations", "googleSearch", "googleSearchRetrieval", "google_search", "google_search_retrieval"]);
const LOWERCASED_CONTENT_VALUED_FIELDS = new Set(["contents", "systeminstruction", "system_instruction", "turns"]);
const FREE_TEXT_FIELDS = new Set(["data", "text", "thoughtSignature", "thought_signature"]);
const OPAQUE_FIELDS = new Set(["args", "functionDeclarations", "function_declarations", "response", "responseJsonSchema", "responseSchema", "response_json_schema", "response_schema"]);
const DEREFERENCED_URI_SCHEMES = ["bigquery://","gs://"];
const MAX_BODY_DEPTH = 64;

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function firstDisallowedKey(node, allowed) {
  for (const key of Object.keys(node)) {
    if (!allowed.has(key)) return key;
  }
  return null;
}

function describeUnknownField(kind, key) {
  return kind + ' field is not allowed in a proxied request: ' + key;
}

function findStringViolation(value, parentKey) {
  if (parentKey !== undefined && FREE_TEXT_FIELDS.has(parentKey)) return null;
  const normalized = value.trim().toLowerCase();
  for (const scheme of DEREFERENCED_URI_SCHEMES) {
    if (normalized.startsWith(scheme)) {
      return 'a proxied request may not reference storage by URI (' + scheme +
        '), because the proxy would read it with the credential of the deployed app';
    }
  }
  return null;
}

function findObjectKeyViolation(node, parentKey) {
  const slot = (parentKey ?? '').toLowerCase();
  if (slot === 'parts') {
    const key = firstDisallowedKey(node, ALLOWED_PART_FIELDS);
    return key ? describeUnknownField('Part', key) : null;
  }
  if (slot === 'tools') {
    const key = firstDisallowedKey(node, ALLOWED_TOOL_FIELDS);
    return key ? describeUnknownField('Tool', key) : null;
  }
  if (LOWERCASED_CONTENT_VALUED_FIELDS.has(slot)) {
    const key = firstDisallowedKey(node, ALLOWED_CONTENT_FIELDS);
    return key ? describeUnknownField('Content', key) : null;
  }
  return null;
}

function findSchemeViolation(node, parentKey, depth) {
  if (depth > MAX_BODY_DEPTH) {
    return 'request body nests deeper than ' + MAX_BODY_DEPTH + ' levels';
  }
  if (typeof node === 'string') return findStringViolation(node, parentKey);
  if (Array.isArray(node)) {
    for (const element of node) {
      const violation = findSchemeViolation(element, parentKey, depth + 1);
      if (violation) return violation;
    }
    return null;
  }
  if (!isPlainObject(node)) return null;
  for (const key of Object.keys(node)) {
    const violation = findSchemeViolation(node[key], key, depth + 1);
    if (violation) return violation;
  }
  return null;
}

function findViolation(node, parentKey, depth) {
  if (parentKey !== undefined && OPAQUE_FIELDS.has(parentKey)) return null;
  if (depth > MAX_BODY_DEPTH) {
    return 'request body nests deeper than ' + MAX_BODY_DEPTH + ' levels';
  }
  if (typeof node === 'string') return findStringViolation(node, parentKey);
  if (Array.isArray(node)) {
    for (const element of node) {
      const violation = findViolation(element, parentKey, depth + 1);
      if (violation) return violation;
    }
    return null;
  }
  if (!isPlainObject(node)) return null;
  const keyViolation = findObjectKeyViolation(node, parentKey);
  if (keyViolation) return keyViolation;
  for (const key of Object.keys(node)) {
    const violation = findViolation(node[key], key, depth + 1);
    if (violation) return violation;
  }
  return null;
}

function validateProxiedRequestBody(bodyText, policy) {
  if (bodyText === undefined || bodyText === null || bodyText === '') {
    return { allowed: true };
  }
  let body;
  try {
    body = JSON.parse(bodyText);
  } catch (e) {
    return { allowed: false, reason: 'request body is not valid JSON' };
  }
  if (!isPlainObject(body)) {
    return { allowed: false, reason: 'request body must be a JSON object' };
  }
  if (policy === 'generate_content') {
    const key = firstDisallowedKey(body, ALLOWED_GENERATE_CONTENT_ROOT_FIELDS);
    if (key) return { allowed: false, reason: describeUnknownField('Request', key) };
  }
  const violation = policy === 'opaque'
    ? findSchemeViolation(body, undefined, 0)
    : findViolation(body, undefined, 0);
  return violation ? { allowed: false, reason: violation } : { allowed: true };
}

// Server-side enforcement of cost limits, regardless of what the browser sends:
// no tools (search/code execution), one candidate, capped output tokens, no extended thinking.
function hardenGenerateContentBody(bodyText) {
  if (bodyText === undefined || bodyText === null || bodyText === '') return bodyText;
  const b = JSON.parse(bodyText);
  delete b.tools;
  delete b.toolConfig;
  delete b.tool_config;
  const gc = { ...(isPlainObject(b.generation_config) ? b.generation_config : {}), ...(isPlainObject(b.generationConfig) ? b.generationConfig : {}) };
  delete b.generation_config;
  const requested = Number(gc.maxOutputTokens ?? gc.max_output_tokens);
  delete gc.max_output_tokens;
  gc.maxOutputTokens = Number.isFinite(requested) && requested > 0 ? Math.min(requested, MAX_OUTPUT_TOKENS) : MAX_OUTPUT_TOKENS;
  delete gc.candidate_count;
  gc.candidateCount = 1;
  delete gc.thinking_config;
  gc.thinkingConfig = { thinkingBudget: 0 };
  b.generationConfig = gc;
  return JSON.stringify(b);
}

function asProxiedBodyText(body) {
  if (body === undefined || body === null || typeof body === 'string') return body;
  return JSON.stringify(body);
}

// Uses Google Application Default Credentials (ADC).
// Users need to run "gcloud auth application-default login" in order to use the proxy.
const auth = new GoogleAuth({
  scopes: ['https://www.googleapis.com/auth/cloud-platform'],
});

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parsePattern(pattern) {
  const paramRegex = /\{\{(.*?)\}\}/g;
  const params = [];
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = paramRegex.exec(pattern)) !== null) {
    params.push(match[1]);
    const literalPart = pattern.substring(lastIndex, match.index);
    parts.push(escapeRegex(literalPart));
    parts.push(`(?<${match[1]}>[A-Za-z0-9\-_.!~*'():@]+)`);
    lastIndex = paramRegex.lastIndex;
  }
  parts.push(escapeRegex(pattern.substring(lastIndex)));
  const regexString = parts.join('');

  return {regex: new RegExp(`^${regexString}$`), params};
}

function isSafePathSegment(value) {
  return !!value && value !== '.' && value !== '..' && encodeURIComponent(value).replace(/%3A/g, ':').replace(/%40/g, '@') === value;
}

function extractParams(patternInfo, url) {
  const match = url.match(patternInfo.regex);
  if (!match) return null;
  const params = {};
  for (let i = 0; i < patternInfo.params.length; i++) {
    const value = match[i + 1];
    if (!isSafePathSegment(value)) return null;
    params[patternInfo.params[i]] = value;
  }
  return params;
}

const FORWARDABLE_REQUEST_HEADERS = new Set([
  "accept",
  "accept-language",
  "content-type",
  "x-goog-api-client",
]);

const STUDIO_CLIENT_TAG = "vertex-agent-studio-app-export/1";

function sanitizeForwardedHeaders(requestHeaders) {
  const forwardable = {};
  for (const [name, value] of Object.entries(requestHeaders || {})) {
    if (FORWARDABLE_REQUEST_HEADERS.has(name.toLowerCase())) {
      forwardable[name.toLowerCase()] = value;
    }
  }
  forwardable['x-goog-api-client'] = forwardable['x-goog-api-client']
    ? `${forwardable['x-goog-api-client']} ${STUDIO_CLIENT_TAG}`
    : STUDIO_CLIENT_TAG;
  return forwardable;
}

async function getAccessToken(res) {
  try {
    const authClient = await auth.getClient();
    const token = await authClient.getAccessToken();
    return token.token;
  } catch (error) {
    console.error('[Node Proxy] Authentication error:', error);
    if (!res) return null;
    if (error.code === 'ERR_GCLOUD_NOT_LOGGED_IN' || (error.message && error.message.includes('Could not load the default credentials'))) {
      res.status(401).json({
        error: 'Authentication Required',
        message: 'Google Cloud Application Default Credentials not found or invalid. Please run "gcloud auth application-default login" and try again.',
      });
    } else {
      res.status(500).json({ error: 'Authentication failed' });
    }
    return null;
  }
}

function getRequestHeaders(accessToken) {
  return {
    'Authorization': `Bearer ${accessToken}`,
    'X-Goog-User-Project': GOOGLE_CLOUD_PROJECT,
    'Content-Type': 'application/json',
  };
}

// --- Proxy Endpoint ---
app.post('/api-proxy', async (req, res) => {

  const { originalUrl, headers, body } = req.body;
  if (!originalUrl) {
    return res.status(400).send('Bad Request: originalUrl is required.');
  }

  // 1. Find the matching API client
  const apiClient = API_CLIENT_MAP.find(p => {
    // We store extractedParams on req for use later if needed, though getVertexUrl takes it as arg.
    req.extractedParams = extractParams(p.patternInfo, originalUrl);
    return req.extractedParams !== null;
  });

  if (!apiClient) {
    console.error(`[Node Proxy] No API client handler found for URL: ${originalUrl}`);
    return res.status(404).json({ error: `No proxy handler found for URL: ${originalUrl}` });
  }

  const extractedParams = req.extractedParams;

  if (!ALLOWED_MODELS.has(extractedParams['model']) || !ALLOWED_API_VERSIONS.has(extractedParams['version'])) {
    console.error('[Node Proxy] Model or API version not allowed');
    return res.status(403).json({ error: 'Model not allowed.' });
  }

  const proxiedBodyText = asProxiedBodyText(body);
  const bodyVerdict = validateProxiedRequestBody(proxiedBodyText, apiClient.bodyPolicy);
  if (!bodyVerdict.allowed) {
    console.error(`[Node Proxy] Rejected request body: ${bodyVerdict.reason}`);
    return res.status(400).json({ error: `Request body not allowed: ${bodyVerdict.reason}` });
  }

  let finalBodyText;
  try {
    finalBodyText = hardenGenerateContentBody(proxiedBodyText);
  } catch (e) {
    return res.status(400).json({ error: 'Request body not allowed: invalid JSON' });
  }

  if (apiClient.getLinkedResourceName) {
    const linkedResourceName = apiClient.getLinkedResourceName(extractedParams);
    if (!ALLOWED_LINKED_RESOURCES.has(linkedResourceName)) {
      console.error(`[Node Proxy] Linked resource not allowed: ${linkedResourceName}`);
      return res.status(403).json({ error: 'Linked resource not allowed.' });
    }
  }

  console.log(`[Node Proxy] Matched API client: ${apiClient.name}`);
  try {
    // 2. Get authenticated access token
    const accessToken = await getAccessToken(res);
    if (!accessToken) return;

    // 3. Construct the full API URL using env-set GOOGLE_CLOUD_PROJECT/LOCATION and extracted params
    const context = {projectId: GOOGLE_CLOUD_PROJECT, region: GOOGLE_CLOUD_LOCATION};
    const apiUrl = apiClient.getApiEndpoint(context, extractedParams);

    // IMPORTANT: Vertex AI Studio SSRF Protection
    // Parse the constructed apiUrl with the standard URL parser (not a
    // regex) and require the resulting hostname to be in the hardcoded
    // ALLOWED_UPSTREAM_HOSTS set. This neutralizes attacks that smuggle a
    // URL-grammar delimiter (e.g. '#') into a pattern parameter to redirect
    // the authenticated upstream request to an attacker-controlled host.
    let parsedApiUrl;
    try {
      parsedApiUrl = new URL(apiUrl);
    } catch (e) {
      console.error(`[Node Proxy] Invalid API URL: ${apiUrl}`);
      return res.status(400).json({ error: 'Invalid API URL.' });
    }
    if (!ALLOWED_UPSTREAM_HOSTS.has(parsedApiUrl.hostname.toLowerCase())) {
      console.error(`[Node Proxy] Upstream host not allowed: ${parsedApiUrl.hostname}`);
      return res.status(400).json({ error: 'Upstream host not allowed.' });
    }
    console.log(`[Node Proxy] Forwarding to Vertex API: ${apiUrl}`);

    // 4. Prepare headers for the API call
    const apiHeaders = getRequestHeaders(accessToken);

    const apiFetchOptions = {
      method: 'POST',
      headers: {...sanitizeForwardedHeaders(headers), ...apiHeaders},
      body: finalBodyText ? finalBodyText : undefined,
    };

    // 5. Make the call to the API
    const apiResponse = await fetch(apiUrl, apiFetchOptions);

    // 6. Respond to the client based on stream type
    if (apiClient.isStreaming) {
      console.log(`[Node Proxy] Sending STREAMING response for ${apiClient.name}`);
      // Set headers for a streaming JSON response
      res.writeHead(apiResponse.status, {
        'Content-Type': 'text/event-stream',
        'Transfer-Encoding': 'chunked',
        'Connection': 'keep-alive',
      });
      // Immediately send headers
      res.flushHeaders();

      if (!apiResponse.body) {
        console.error('[Node Proxy] Streaming response has no body.');
        return res.end(JSON.stringify({ error: 'Streaming response body is null' }));
      }

      const decoder = new TextDecoder();
      let deltaChunk = '';
      apiResponse.body.on('data', (encodedChunk) => {
        if (res.writableEnded) return; // Prevent writing after res.end()

        try {
          if (!apiClient.transformFn) {
            res.write(encodedChunk);
          } else {
            const decodedChunk = decoder.decode(encodedChunk, { stream: true });
            deltaChunk = deltaChunk + decodedChunk;

            const {result, inProgress} = apiClient.transformFn(deltaChunk);
            if (result && !inProgress) {
              deltaChunk = '';
              res.write(new TextEncoder().encode(result));
            }
          }
        } catch (error) {
          console.error(`[Node Proxy] Error processing streaming response for ${apiClient.name}`);
          console.error(error);
        }
      });

      apiResponse.body.on('end', () => {
        deltaChunk = '';
        console.log(`[Node Proxy] Vertex stream finished and all data processed for ${apiClient.name}`);
        res.end();
      });

      apiResponse.body.on('error', (streamError) => {
        console.error('[Node Proxy] Error from Vertex stream:', streamError);
        if (!res.writableEnded) {
          res.end(JSON.stringify({ proxyError: 'Stream error from Vertex AI', details: streamError.message }));
        }
      });

      res.on('error', (resError) => {
        console.error('[Node Proxy] Error writing to client response:', resError);
        // The source stream might need to be destroyed if an error occurs here.
        if (apiResponse.body && typeof apiResponse.body.destroy === 'function') {
             apiResponse.body.destroy(resError);
        }
      });
    } else {
      // Non-streaming response handling
      console.log(`[Node Proxy] Sending JSON response for ${apiClient.name}`);
      const data = await apiResponse.json();
      res.status(apiResponse.status).json(data);
    }
  } catch (error) {
    console.error(`[Node Proxy] Error proxying request for ${apiClient.name}`);
    console.error(error)
    // Details stay in the server log; never send internal error objects to the browser.
    if (!res.headersSent) res.status(500).json({ error: 'Internal proxy error' });
  }
});

// Production: serve the built frontend (frontend/dist) from the same origin as /api-proxy.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = process?.env?.FRONTEND_DIST || path.resolve(__dirname, '../frontend/dist');
if (fs.existsSync(path.join(FRONTEND_DIST, 'index.html'))) {
  app.use(express.static(FRONTEND_DIST));
  // Only the site's real pages get index.html; any other URL is a genuine 404 (same routes as frontend/index.tsx).
  const SPA_ROUTES = new Set(['', '/about', '/organization', '/admission', '/calendar', '/admin', '/landing']);
  app.get('/{*splat}', (req, res) => {
    const p = req.path.replace(/\/+$/, '');
    const isPage = SPA_ROUTES.has(p) || p.startsWith('/admin/') || p.startsWith('/landing/');
    if (isPage) return res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
    res.status(404).type('html').send('<!doctype html><meta charset="utf-8"><title>404</title><p>Page not found. <a href="/">Back to the home page</a></p>');
  });
}

app.listen(PORT, API_BACKEND_HOST, () => {
  console.log(`Vertex AI Backend listening at http://localhost:${PORT}`);
});
