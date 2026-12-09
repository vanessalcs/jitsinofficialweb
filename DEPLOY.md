# Deployment guide (Firebase + Cloud Run + custom domain)

Replace `YOUR_PROJECT_ID` with your Google Cloud project ID. Region examples use `asia-southeast1` (Singapore).

## Local preview
```
npm install
# backend/.env.local  (copy from backend/.env.example and fill in)
# frontend/.env.local (VITE_APP_PROXY_HEADER must equal backend PROXY_HEADER)
gcloud auth application-default login   # needed only for the AI chat
npm run dev                              # frontend :5173, backend :5000
```

## 1. Firebase
1. console.firebase.google.com -> Add project (choose your existing Google Cloud project).
2. Build -> Authentication -> Sign-in method -> enable **Anonymous**.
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
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com aiplatform.googleapis.com secretmanager.googleapis.com

gcloud artifacts repositories create cloud-run-source-deploy --repository-format=docker --location=asia-southeast1

gcloud iam service-accounts create jitsin-web
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:jitsin-web@YOUR_PROJECT_ID.iam.gserviceaccount.com" --role="roles/aiplatform.user"

# proxy header = same value as PROXY_HEADER in backend/.env.local
printf '%s' 'YOUR_PROXY_HEADER_VALUE' | gcloud secrets create proxy-header --data-file=-
gcloud secrets add-iam-policy-binding proxy-header \
  --member="serviceAccount:jitsin-web@YOUR_PROJECT_ID.iam.gserviceaccount.com" --role="roles/secretmanager.secretAccessor"
```

Give the **Cloud Build service account** permission to deploy (find it with `gcloud projects describe YOUR_PROJECT_ID --format="value(projectNumber)"`; it is `PROJECT_NUMBER-compute@developer.gserviceaccount.com` unless you configured another):
```
SA=serviceAccount:PROJECT_NUMBER-compute@developer.gserviceaccount.com
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID --member=$SA --role=roles/run.admin
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID --member=$SA --role=roles/artifactregistry.writer
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID --member=$SA --role=roles/logging.logWriter
gcloud iam service-accounts add-iam-policy-binding jitsin-web@YOUR_PROJECT_ID.iam.gserviceaccount.com --member=$SA --role=roles/iam.serviceAccountUser
gcloud secrets add-iam-policy-binding proxy-header --member=$SA --role=roles/secretmanager.secretAccessor
```

## 3. Build and deploy (every release)
```
gcloud builds submit --config cloudbuild.yaml
```
Prints the `https://jitsin-web-xxxxx.a.run.app` URL. Use `--substitutions=_VERTEX_LOCATION=...` to change the Vertex AI location.

## 4. Custom domain (IT manages DNS)
1. Search Console (search.google.com/search-console) -> add the domain property `jitsin-ind.edu.my`; ask IT to add the TXT record it shows (or add your Google account as owner if already verified).
2. Create the mapping:
   ```
   gcloud beta run domain-mappings create --service jitsin-web --domain portal.jitsin-ind.edu.my --region asia-southeast1
   ```
3. Ask IT to add the records it prints (normally `portal` CNAME `ghs.googlehosted.com`). HTTPS is issued automatically (minutes to ~1 hour).
4. Add the domain to Firebase authorized domains and the API key referrers.

Domain mappings are a preview feature and are not available in every region; the fallback is a global external load balancer.

## Notes
- `VITE_APP_PROXY_HEADER` ends up in the public JS bundle; it only deters casual misuse of `/api-proxy`. The rate limiter and request validation in `backend/server.js` are the real protection. Do not remove them.
- Never commit `.env*` files (except `*.example`); `.gitignore` blocks them.
