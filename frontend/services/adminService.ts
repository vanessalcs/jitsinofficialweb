import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { ref as storageRef, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth, db, storage, ApplicationDocument, PublicVacancy } from './firebaseService';

export const ADMIN_EMAIL_DOMAIN = 'jitsin-ind.edu.my';
export type AdminAccess = 'ok' | 'pending' | 'wrong-domain' | 'signed-out';
export type ApplicationStatus = 'received' | 'shortlisted' | 'rejected';

export interface AdminApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  department: string;
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
  applicantMajor: string;
  applicantMessage: string;
  status: ApplicationStatus;
  adminNote: string;
  createdAt: Date | null;
  documents: ApplicationDocument[];
}

// ---------- sign-in ----------
export async function adminSignIn(): Promise<User> {
  const provider = new GoogleAuthProvider();
  // 'hd' only pre-selects school accounts in the Google picker; real enforcement is in the security rules.
  provider.setCustomParameters({ hd: ADMIN_EMAIL_DOMAIN, prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function adminSignOut(): Promise<void> {
  await signOut(auth);
}

export function watchAuth(cb: (user: User | null) => void) {
  return onAuthStateChanged(auth, cb);
}

/** Anonymous visitors count as signed out here. Pass refresh=true after an administrator granted access. */
export async function getAdminAccess(user: User | null, refresh = false): Promise<AdminAccess> {
  if (!user || user.isAnonymous) return 'signed-out';
  const email = (user.email || '').toLowerCase();
  if (!email.endsWith('@' + ADMIN_EMAIL_DOMAIN) || !user.emailVerified) return 'wrong-domain';
  const token = await user.getIdTokenResult(refresh);
  return token.claims.jitsinWebAdmin === true ? 'ok' : 'pending';
}

// ---------- vacancies ----------
export interface VacancyInput {
  id?: string;
  title: string;
  department: string;
  type: '全职 (Full-time)' | '兼职 (Part-time)';
  requirements: string[];
  responsibilities: string[];
  deadline: string;
  urgent: boolean;
  status: 'open' | 'closed';
  order: number;
}

export async function saveVacancy(v: VacancyInput): Promise<void> {
  const { id, ...data } = v;
  const payload = { ...data, updatedAt: serverTimestamp() };
  if (id) {
    await setDoc(doc(db, 'vacancies', id), payload, { merge: true });
  } else {
    await addDoc(collection(db, 'vacancies'), { ...payload, createdAt: serverTimestamp() });
  }
}

export async function deleteVacancy(id: string): Promise<void> {
  await deleteDoc(doc(db, 'vacancies', id));
}

/** One-time copy of the vacancies that used to be hard-coded in the website. Keeps their original ids. */
export async function importVacancies(list: Omit<PublicVacancy, 'status' | 'order'>[]): Promise<void> {
  const batch = writeBatch(db);
  list.forEach((j, i) => {
    batch.set(doc(db, 'vacancies', j.id), {
      title: j.title,
      department: j.department,
      type: j.type,
      requirements: j.requirements,
      responsibilities: j.responsibilities,
      deadline: j.deadline,
      urgent: !!j.urgent,
      status: 'open',
      order: i + 1,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });
  await batch.commit();
}

// ---------- applications ----------
export function subscribeToApplications(
  onUpdate: (items: AdminApplication[]) => void,
  onError?: (e: Error) => void
) {
  const q = query(collection(db, 'job_applications'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(
        snap.docs.map((d) => {
          const v = d.data();
          return {
            id: d.id,
            jobId: v.jobId || '',
            jobTitle: v.jobTitle || '',
            department: v.department || '',
            applicantName: v.applicantName || '',
            applicantPhone: v.applicantPhone || '',
            applicantEmail: v.applicantEmail || '',
            applicantMajor: v.applicantMajor || '',
            applicantMessage: v.applicantMessage || '',
            status: (['shortlisted', 'rejected'].includes(v.status) ? v.status : 'received') as ApplicationStatus,
            adminNote: v.adminNote || '',
            createdAt: v.createdAt?.toDate ? v.createdAt.toDate() : null,
            documents: Array.isArray(v.documents) ? v.documents : [],
          };
        })
      );
    },
    (err) => {
      console.error('applications subscription error:', err);
      if (onError) onError(err);
    }
  );
}

export async function updateApplication(
  id: string,
  patch: { status?: ApplicationStatus; adminNote?: string }
): Promise<void> {
  await updateDoc(doc(db, 'job_applications', id), patch);
}

export async function getDocumentUrl(path: string): Promise<string> {
  return getDownloadURL(storageRef(storage, path));
}

/** Permanently removes the applicant's files first, then the record (personal-data deletion on request). */
export async function deleteApplication(app: AdminApplication): Promise<void> {
  for (const d of app.documents) {
    try {
      await deleteObject(storageRef(storage, d.path));
    } catch (err: any) {
      // Already-missing files must not block deleting the record.
      if (err?.code !== 'storage/object-not-found') throw err;
    }
  }
  await deleteDoc(doc(db, 'job_applications', app.id));
}
