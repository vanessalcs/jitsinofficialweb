// Grants (or revokes) access to the website admin area (/admin) for a school Google account.
//
//   node scripts/grant-admin.mjs someone@jitsin-ind.edu.my            # grant
//   node scripts/grant-admin.mjs someone@jitsin-ind.edu.my --revoke   # revoke
//
// Prerequisites (one time): `gcloud auth application-default login` with an account that can manage
// Firebase Auth in project jit-sin-ai. The person must have opened /admin and signed in with Google at
// least once, so their Firebase user exists. After granting, they click "重新检查" on the admin page
// (or sign out and in again).
//
// Uses the dedicated claim `jitsinWebAdmin`, which the website's security rules check. It does not touch
// any other claims used by other school systems in this Firebase project.
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const DOMAIN = 'jitsin-ind.edu.my';
const CLAIM = 'jitsinWebAdmin';
const PROJECT = process.env.GOOGLE_CLOUD_PROJECT || 'jit-sin-ai';

const args = process.argv.slice(2);
const revoke = args.includes('--revoke');
const email = (args.find((a) => !a.startsWith('--')) || '').trim().toLowerCase();

if (!email || !email.endsWith('@' + DOMAIN)) {
  console.error(`Usage: node scripts/grant-admin.mjs name@${DOMAIN} [--revoke]`);
  process.exit(1);
}

initializeApp({ credential: applicationDefault(), projectId: PROJECT });
const auth = getAuth();

try {
  const user = await auth.getUserByEmail(email);
  const claims = { ...(user.customClaims || {}) };
  if (revoke) delete claims[CLAIM];
  else claims[CLAIM] = true;
  await auth.setCustomUserClaims(user.uid, claims);
  await auth.revokeRefreshTokens(user.uid); // forces a fresh token so the change applies promptly
  console.log(`${revoke ? 'Revoked' : 'Granted'} ${CLAIM} for ${email} (project ${PROJECT}).`);
} catch (err) {
  if (err?.code === 'auth/user-not-found') {
    console.error(`No Firebase user for ${email}. Ask them to open /admin and sign in with Google once, then run this again.`);
  } else {
    console.error('Failed:', err?.message || err);
  }
  process.exit(1);
}
