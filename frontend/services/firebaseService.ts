import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider, getToken } from 'firebase/app-check';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  serverTimestamp, 
  query, 
  orderBy, 
  limit, 
  onSnapshot 
} from 'firebase/firestore';
import { 
  getAuth, 
  signInAnonymously, 
  onAuthStateChanged,
  User
} from 'firebase/auth';
import firebaseConfig from '../firebase/config.json';

// 初始化单例
export const app = initializeApp(firebaseConfig.webAppConfig);

// Firebase App Check (invisible reCAPTCHA Enterprise, no visitor sign-in or interaction).
// Proves to Firestore and to our /api-proxy backend that requests come from a real browser on this site.
// The site key is public; it is injected at build time from VITE_RECAPTCHA_SITE_KEY.
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
let appCheck: ReturnType<typeof initializeAppCheck> | null = null;
if (RECAPTCHA_SITE_KEY) {
  try {
    if (import.meta.env.DEV) {
      // Local development: prints a debug token in the browser console; register it in Firebase console > App Check.
      (self as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }
    appCheck = initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY),
      isTokenAutoRefreshEnabled: true,
    });
    // Let the AI proxy shim (plain JS, loaded separately) fetch a token for each request.
    (window as any).__getAppCheckToken = async () => {
      try {
        return (await getToken(appCheck!, false)).token;
      } catch {
        return undefined; // never block the page if App Check is unavailable
      }
    };
  } catch (err) {
    console.warn('App Check init warning:', err);
  }
}
export const db = getFirestore(app, firebaseConfig.databaseId);
export const auth = getAuth(app);

// 启动时确保已建立受信任的鉴权会话
let currentUser: User | null = null;
let authPromise: Promise<User> | null = null;

export function ensureAuthenticated(): Promise<User> {
  if (currentUser) {
    return Promise.resolve(currentUser);
  }
  if (!authPromise) {
    authPromise = new Promise((resolve, reject) => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          currentUser = user;
          unsubscribe();
          resolve(user);
        } else {
          try {
            const credential = await signInAnonymously(auth);
            currentUser = credential.user;
            unsubscribe();
            resolve(credential.user);
          } catch (err) {
            reject(err);
          }
        }
      });
    });
  }
  return authPromise;
}

// 自动在模块载入时发起鉴权会话
ensureAuthenticated().catch((err) => {
  console.warn('Firebase Auth anonymous init warning:', err);
});

export interface UecWish {
  id: string;
  authorName: string;
  identity: '高三应届生' | '初三考生' | '在校学弟妹' | '学生家长' | '日新校友' | '任课教师';
  content: string;
  targetExam: string;
  authorId: string;
  createdAt?: string;
}

export interface JobApplicationData {
  jobId: string;
  jobTitle: string;
  department: string;
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
  applicantMajor: string;
  applicantMessage: string;
}

// 1. 提交职位申请至 Firestore
export async function submitJobApplication(data: JobApplicationData): Promise<string> {
  const user = await ensureAuthenticated();
  const docRef = await addDoc(collection(db, 'job_applications'), {
    ...data,
    applicantUid: user.uid,
    createdAt: serverTimestamp(),
    status: 'received',
  });
  return docRef.id;
}

// 2. 实时订阅统考考生祝福打气墙
export function subscribeToUecWishes(
  onUpdate: (wishes: UecWish[]) => void,
  onError?: (error: Error) => void
) {
  const q = query(
    collection(db, 'uec_wishes'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: UecWish[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        let formattedDate = '刚刚';
        if (d.createdAt?.toDate) {
          formattedDate = d.createdAt.toDate().toLocaleDateString('zh-CN', {
            month: 'numeric',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          });
        }
        return {
          id: docSnap.id,
          authorName: d.authorName || '日新人',
          identity: d.identity || '日新校友',
          content: d.content || '',
          targetExam: d.targetExam || '2027年高中统考',
          authorId: d.authorId || '',
          createdAt: formattedDate
        };
      });
      onUpdate(items);
    },
    (err) => {
      console.error('Failed to subscribe to UEC wishes:', err);
      if (onError) onError(err);
    }
  );
}

// 3. 发布统考打气留言
export async function postUecWish(
  authorName: string,
  identity: UecWish['identity'],
  content: string,
  targetExam: string
): Promise<string> {
  const user = await ensureAuthenticated();
  const docRef = await addDoc(collection(db, 'uec_wishes'), {
    authorName,
    identity,
    content,
    targetExam,
    authorId: user.uid,
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

// 4. 记录单点登录日志（系统审计）
export async function logPortalAccess(portalId: string, accountName: string) {
  try {
    const user = await ensureAuthenticated();
    await addDoc(collection(db, 'portal_access_logs'), {
      portalId,
      accountName,
      userUid: user.uid,
      timestamp: serverTimestamp()
    });
  } catch (err) {
    console.debug('Portal access log error:', err);
  }
}
