# ---- build the frontend ----
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json frontend/
COPY backend/package.json backend/
RUN npm ci
COPY frontend frontend
# Must match the PROXY_HEADER value set on the Cloud Run service.
# It is embedded in the public JS bundle, so it only deters casual misuse; it is not a real secret.
ARG VITE_APP_PROXY_HEADER
ENV VITE_APP_PROXY_HEADER=$VITE_APP_PROXY_HEADER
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
# Cloud Run sets PORT. GOOGLE_CLOUD_PROJECT, GOOGLE_CLOUD_LOCATION, PROXY_HEADER come from service env/Secret Manager.
CMD ["node", "backend/server.js"]
