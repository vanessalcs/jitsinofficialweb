# Deployment guide (Firebase + Cloud Run + custom domain)

Replace `YOUR_PROJECT_ID` with your Google Cloud project ID. Region examples use `asia-southeast1` (Singapore).

This is a **public website**: visitors never sign in. The AI chat is protected by server-side limits (below), not by a secret in the browser.

## Local preview
```
npm install
# backend/.env.local: copy backend/.env.example and fill in GOOGLE_CLOUD_PROJECT / GOOGLE_CLOUD_LOCATION
gcloud auth application-default login   # needed only for the AI chat
npm run dev                              # frontend :5173, backend :5000
```

## How the AI endpoint is protected (backend/server.js)
| Control | Value | Where to change |
|---|---|---|
| Allowed model | `gemini-3.5-flash-lite` only (other models are rejected with 403) | `ALLOWED_MODELS` |
| Max output tokens per reply | 1024 (forced server-side, whatever the browser asks) | `MAX_OUTPUT_TOKENS` |
| Tools (Google Search, code execution) | stripped from every request | `hardenGenerateContentBody` |
| Extended "thinking" | disabled (cheaper, predictable cost) | `hardenGenerateContentBody` |
| Max request body | 32 KB | `MAX_REQUEST_BODY` |
| Per-IP rate limit | 20 requests / 15 min | `RATE_LIMIT_PER_IP` |
| Global rate limit | 60 requests / 15 min **per Cloud Run instance** (max 3 instances, so at most ~180) | `RATE_LIMIT_GLOBAL` |
| Same-origin check | `Origin` must match the site's own host (blocks other websites from using your API) | `sameOriginOnly` / env `ALLOWED_ORIGINS` |
| WebSocket / Live API (`/ws-proxy`) | removed | - |
| Cloud Run scale cap | `--max-instances=3` | `cloudbuild.yaml` |

Notes:
- The **Origin check is not authentication**: a script can forge it. The real protections are the limits above, Vertex AI quotas, the Cloud Run instance cap and the budget alert.
- Rate limits are counted in memory per instance and reset when an instance restarts. They are a brake, not an exact meter.
- The old `PROXY_HEADER` / `proxy-header` secret is **no longer used**. Do not create it.
- Client IPs depend on `TRUST_PROXY_HOPS` (default 2 = Cloud Run + Firebase Hosting, measured with `DEBUG_PROXY=1`). Wrong values make all visitors share one rate-limit bucket. Re-measure if you add a load balancer.
- If the chat shows the "temporarily unavailable" message with the school phone number, a limit was hit; this is intended.

## Temporary public site (Firebase Hosting in front of Cloud Run)
- URL: https://jitsin-ind-edu-my.web.app (also https://jitsin-ind-edu-my.firebaseapp.com). Config: `firebase.json` -> `hosting` (site `jitsin-ind-edu-my`), which rewrites every path to the Cloud Run service `jitsin-web`.
- Update the Hosting config: `firebase.cmd deploy --only hosting --project jit-sin-ai`. The Cloud Run service itself is updated with `gcloud builds submit --config cloudbuild.yaml`.
- Already handled: the Hosting origins are in `_ALLOWED_ORIGINS` (cloudbuild.yaml), both domains are in the reCAPTCHA key, and `TRUST_PROXY_HOPS=2`.
- Do NOT use the sites `jit-sin-ai` (redirects to the ICT site) or `jsi-ict` (live ICT platform); they belong to other things in this project.
- Replacing it later: deploy the new website to another Hosting site or domain and point the school domain there, or take this one down with `firebase.cmd hosting:disable --site jitsin-ind-edu-my --project jit-sin-ai`. Nothing else depends on it.

## 1. Firebase
1. console.firebase.google.com -> Add project (choose your existing Google Cloud project).
2. Build -> Authentication -> Sign-in method -> enable **Anonymous** (the site signs visitors in silently in the background; they never see a login).
3. Build -> Firestore Database -> Create database (production mode, region `asia-southeast1`). Note the database ID if it is not `(default)`.
4. Project settings -> Your apps -> Add Web app. Put the config values into `frontend/firebase/config.json` (same structure: `webAppConfig` + `databaseId`).
5. Deploy the security rules:
   ```
   npm install -g firebase-tools
   firebase login
   firebase init firestore      # rules file: frontend/firebase/firestore.rules
   firebase deploy --only firestore:rules
   ```
6. Google Cloud Console -> APIs & Services -> Credentials -> restrict the Browser API key to your domains (HTTP referrers).
7. Authentication -> Settings -> Authorized domains: add the Cloud Run URL and your custom domain.

## 2. Cloud Run (one-time setup)
```
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com aiplatform.googleapis.com

gcloud artifacts repositories create cloud-run-source-deploy --repository-format=docker --location=asia-southeast1

gcloud iam service-accounts create jitsin-web
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:jitsin-web@YOUR_PROJECT_ID.iam.gserviceaccount.com" --role="roles/aiplatform.user"
```
(No Secret Manager API, secret or secret IAM bindings are needed any more.)

Give the **Cloud Build service account** permission to deploy (find the number with `gcloud projects describe YOUR_PROJECT_ID --format="value(projectNumber)"`; it is `PROJECT_NUMBER-compute@developer.gserviceaccount.com` unless you configured another):
```
SA=serviceAccount:PROJECT_NUMBER-compute@developer.gserviceaccount.com
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID --member=$SA --role=roles/run.admin
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID --member=$SA --role=roles/artifactregistry.writer
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID --member=$SA --role=roles/logging.logWriter
gcloud iam service-accounts add-iam-policy-binding jitsin-web@YOUR_PROJECT_ID.iam.gserviceaccount.com --member=$SA --role=roles/iam.serviceAccountUser
```

## 3. Build and deploy (every release)
```
gcloud builds submit --config cloudbuild.yaml
```
Prints the `https://jitsin-web-xxxxx.a.run.app` URL. Use `--substitutions=_VERTEX_LOCATION=...` to change the Vertex AI location.

Cloud Run settings applied by `cloudbuild.yaml`:
- `--max-instances=3`: hard cap on scale-out. Raise it only if you see real traffic needing it.
- `--min-instances=0`: no cost when idle (first visit after idle takes a couple of seconds longer).
- `--concurrency=40`: each instance handles up to 40 requests at once. The chat mostly waits on Vertex AI, which Node handles well; 40 x 3 instances = 120 simultaneous requests, far above what a school site needs. Lower values spread load over more instances; higher values use fewer instances. 40 is a safe middle (the Cloud Run default is 80).
- `--cpu=1 --memory=512Mi --timeout=60`: small footprint, replies must finish within 60 s.
- `--allow-unauthenticated`: required so the public can open the site without signing in.

## 4. Custom domain (IT manages DNS)
1. Search Console (search.google.com/search-console) -> add the domain property `jitsin-ind.edu.my`; ask IT to add the TXT record it shows (or add your Google account as owner if already verified).
2. Create the mapping:
   ```
   gcloud beta run domain-mappings create --service jitsin-web --domain portal.jitsin-ind.edu.my --region asia-southeast1
   ```
3. Ask IT to add the records it prints (normally `portal` CNAME `ghs.googlehosted.com`). HTTPS is issued automatically (minutes to ~1 hour).
4. Add the domain to Firebase authorized domains and the API key referrers. The same-origin check accepts the custom domain automatically.

Domain mappings are a preview feature and are not available in every region; the fallback is a global external load balancer (then re-measure `TRUST_PROXY_HOPS` with `DEBUG_PROXY=1`).

## 5. Budget alerts (do this before going live)
A budget **sends alerts; it does not stop spending**. Create it in the Cloud Console:
1. Console -> **Billing** -> choose the billing account linked to the project. (You need the Billing Account Administrator or Billing Account Costs Manager role; ask whoever owns the billing account if the menu is missing.)
2. Left menu -> **Budgets & alerts** -> **Create budget**.
3. Name: `jitsin-web monthly`. Scope: Projects -> select only this project; Services -> All services.
4. Amount: **Specified amount**, e.g. **USD 20** (choose a figure the school is comfortable losing in a bad month).
5. Alert thresholds: add **50%, 90%, 100%** of *Actual* spend, plus **100% of Forecasted** spend.
6. Notifications: tick **Email alerts to billing admins and users**, and **Link Monitoring email notification channels** to add extra addresses (IT + you).
7. Save. Test by temporarily setting a tiny budget (e.g. USD 1) if you want to see an alert arrive.

Equivalent CLI (needs `gcloud services enable billingbudgets.googleapis.com`):
```
gcloud billing budgets create --billing-account=BILLING_ACCOUNT_ID --display-name="jitsin-web monthly" \
  --filter-projects=projects/YOUR_PROJECT_NUMBER --budget-amount=20USD \
  --threshold-rule=percent=0.5 --threshold-rule=percent=0.9 --threshold-rule=percent=1.0 \
  --threshold-rule=percent=1.0,basis=forecasted-spend
```
Optional hard stop: Google documents "Disable billing usage with notifications" (budget -> Pub/Sub -> Cloud Function that unlinks billing). It takes the **whole site offline** when triggered, so only set it up if the school prefers an outage over an unexpected bill.

## 6. Vertex AI quota limits (a second safety net)
Quotas cap how many Gemini calls the project can make even if something bypasses the app's limits.
1. Console -> **IAM & Admin** -> **Quotas & System limits**.
2. In the filter, choose **Service: Vertex AI API** and search for `gemini-3.5-flash-lite`.
3. Find the **"Generate content requests per minute"** quota for the base model `gemini-3.5-flash-lite` (the row for the location you use; for `GOOGLE_CLOUD_LOCATION=global` choose the `global` dimension). If you also see **input/output tokens per minute** quotas for the model, handle them the same way. Exact names change between releases; the filter text `generate content` / `tokens per minute` finds them.
4. Tick the row -> **Edit quota** (or the three-dot menu -> Edit quota) -> enter a **lower** value than the default. Suggested start: **30 requests per minute** (the app itself can never exceed roughly 12/min: 180 per 15 min across 3 instances) and a tokens-per-minute limit of about **100,000**. Submit.
5. Reducing a quota normally applies immediately and needs no approval. You can raise it again later if the site grows.
6. Check it worked: Quotas page -> the row shows your new limit; **Monitoring -> Metrics Explorer** (`serviceruntime.googleapis.com/quota/rate/net_usage`) shows usage against it.

Also useful: Console -> **APIs & Services -> Enabled APIs -> Vertex AI API -> Quotas** shows the same limits per metric.

## 7. Firebase App Check (invisible reCAPTCHA Enterprise, no visitor sign-in)
The browser silently obtains a token (reCAPTCHA Enterprise, score-based, no checkbox) and sends it to Firestore and to `/api-proxy`. The backend verifies it with `firebase-admin`.

- Site key: `VITE_RECAPTCHA_SITE_KEY` (public, not a secret). Local: `frontend/.env.local`. Production: `_RECAPTCHA_SITE_KEY` in `cloudbuild.yaml`.
- Backend mode: env `APP_CHECK_MODE` = `off` (default, local dev) | `monitor` | `enforce`. `cloudbuild.yaml` deploys with `monitor` (`_APP_CHECK_MODE`).
  - `monitor`: invalid/missing tokens are logged as `[AppCheck] ...` but nobody is blocked.
  - `enforce`: requests without a valid token get 403. Visitors whose browser blocks reCAPTCHA (some ad blockers) then see the chat's fallback message with the school phone number.
  - If Google's verification service itself is unreachable, requests are allowed (the chat is not taken down by an outage).
- Required setup (already done by you): reCAPTCHA Enterprise key with your domains, registered in Firebase console -> App Check -> your web app.
- Rollout:
  1. Deploy with `monitor`. Open the site, use the chat, then check Cloud Run logs for `[AppCheck]` lines and Firebase console -> App Check -> **APIs / Metrics** (verified vs unverified requests).
  2. When real visitors show as verified and `[AppCheck]` warnings are only from bots/tests, switch: `gcloud builds submit --config cloudbuild.yaml --substitutions=_APP_CHECK_MODE=enforce`.
  3. Optionally turn on enforcement for **Cloud Firestore** in Firebase console -> App Check -> APIs (do it after step 1 shows verified traffic; this protects job applications from scripted spam).
- Local development with App Check: set `VITE_RECAPTCHA_SITE_KEY` in `frontend/.env.local`, open the site, copy the **debug token** printed in the browser console, and add it in Firebase console -> App Check -> your app -> Manage debug tokens. Without it, local tokens are simply not issued (the site still works; the backend runs with `APP_CHECK_MODE=off`).
- Add every production domain (Cloud Run URL and custom domain) to the reCAPTCHA key's domain list, or tokens will fail there. See the maintainer's notes before enabling.

## 8. Admin area (/admin): vacancies, applications and uploaded documents
Staff open `https://<site>/admin` and sign in with a school Google account (`@jitsin-ind.edu.my`). Visitors to the public site never sign in.

What it does:
- **招聘职位 (Vacancies):** add, edit, close/reopen, delete. The public Recruitment section shows them live. First time: click "导入现有职位" to copy the 5 built-in vacancies into the database. Until that happens the site keeps showing the built-in list.
- **应聘资料 (Applications):** every application with applicant details and uploaded files (open/download), status (新申请 / 入围 / 不适合), private notes, filters, search, CSV export, and permanent deletion (record + files) for personal-data requests.
- **校内新闻 (News):** publish, edit, hide and delete news with photo upload (JPG/PNG/WebP, 5 MB, stored publicly under `site/news/`). First time: import the 5 built-in articles or start empty; after that the public site shows only admin-managed news. Hidden articles are not readable by the public.
- Applicants can upload up to 5 files (PDF, Word, JPG, PNG, WebP), 10 MB each. Files are stored privately in Cloud Storage under `applications/<uid>/<applicationId>/`; only admins can read them.

Who can see applications: signing in is open to any `@jitsin-ind.edu.my` Google account, but **only accounts granted the `jitsinWebAdmin` permission** can see data (applications contain phone numbers, emails and CVs; school accounts may include students). Admin emails are never stored in the repo.

Grant or revoke access (one time `gcloud auth application-default login`, and the person must have opened `/admin` and signed in once):
```
node scripts/grant-admin.mjs someone@jitsin-ind.edu.my
node scripts/grant-admin.mjs someone@jitsin-ind.edu.my --revoke
```
Then they click "我已获授权，重新检查" on the admin page.
To let **every** school account in, remove `&& request.auth.token.jitsinWebAdmin == true` from `isWebAdmin()` in both `frontend/firebase/firestore.rules` and `storage.rules` and redeploy the rules (not recommended: it exposes applicants' data to all school accounts).

Deploy order for this feature:
1. `firebase.cmd deploy --only firestore:rules,storage --project jit-sin-ai` (check first with `--dry-run`).
2. `gcloud builds submit --config cloudbuild.yaml` (new site code).
3. Grant the first admin (above), open `/admin`, import vacancies.

Shared project warning: `storage.rules` also contains the **ICT platform's** `/documents/` rules (copied verbatim). Deploying storage rules replaces the whole bucket ruleset, so always keep that block intact. The admin permission claim has a unique name (`jitsinWebAdmin`) so it does not clash with other school systems.

Not yet enforced: App Check on Firestore/Storage (see section 7). Anyone can still upload files into their own anonymous folder up to the size/type limits; enabling App Check enforcement and a Storage lifecycle rule for orphaned `applications/` files are the recommended next hardening steps.

## Notes
- Never commit `.env*` files (except `*.example`); `.gitignore` blocks them.
- Review Cloud Run logs (Console -> Cloud Run -> jitsin-web -> Logs) for 429 (rate limit) and 403 (origin / model) responses; a sudden spike means someone is probing the endpoint.
