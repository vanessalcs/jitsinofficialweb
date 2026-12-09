# ---- build the frontend ----
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json frontend/
COPY backend/package.json backend/
RUN npm ci
COPY frontend frontend
# Public reCAPTCHA Enterprise site key for Firebase App Check (not a secret).
ARG VITE_RECAPTCHA_SITE_KEY
ENV VITE_RECAPTCHA_SITE_KEY=$VITE_RECAPTCHA_SITE_KEY
RUN npm run build --prefix frontend

# ---- runtime: Express serves API proxy + built frontend ----
FROM node:22-slim
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json frontend/
COPY backend/package.json backend/
RUN npm ci --omit=dev --workspace backend --include-workspace-root=false
COPY backend backend
COPY --from=build /app/frontend/dist frontend/dist
USER node
# Cloud Run sets PORT. GOOGLE_CLOUD_PROJECT and GOOGLE_CLOUD_LOCATION come from service env vars.
CMD ["node", "backend/server.js"]
