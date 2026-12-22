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
  onSnapshot,
  doc,
  setDoc,
  where
} from 'firebase/firestore';
import type { NewsItem } from '../types';
import { getStorage, ref as storageRef, uploadBytes } from 'firebase/storage';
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
export const storage = getStorage(app);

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

// ---- 应聘附件（简历、证书等）限制：与 storage.rules 保持一致 ----
export const MAX_APPLICATION_FILES = 5;
export const MAX_APPLICATION_FILE_BYTES = 10 * 1024 * 1024;
const EXT_TO_MIME: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};
export const APPLICATION_FILE_ACCEPT = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.webp';

export interface ApplicationDocument {
  name: string;
  path: string;
  size: number;
  contentType: string;
}

function resolveContentType(file: File): string | null {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  const byExt = EXT_TO_MIME[ext];
  if (!byExt) return null;
  // Some browsers report an empty/odd type for .docx; trust the extension, but never a mismatching real type.
  if (file.type && file.type !== byExt && !(byExt === 'image/jpeg' && file.type === 'image/jpg')) {
    return Object.values(EXT_TO_MIME).includes(file.type) ? file.type : null;
  }
  return byExt;
}

export function validateApplicationFiles(files: File[]): string | null {
  if (files.length > MAX_APPLICATION_FILES) return '最多可上传 ' + MAX_APPLICATION_FILES + ' 个文件。';
  for (const f of files) {
    if (f.size === 0) return '文件「' + f.name + '」是空文件。';
    if (f.size > MAX_APPLICATION_FILE_BYTES) return '文件「' + f.name + '」超过 10 MB 大小限制。';
    if (!resolveContentType(f)) return '文件「' + f.name + '」格式不支持（仅限 PDF、Word、JPG、PNG、WebP）。';
  }
  return null;
}

function safeFileName(name: string): string {
  // keep letters, digits, dot, dash, underscore and Chinese characters; everything else becomes "_"
  return name.replace(/[^\w.\-一-龥 ]+/g, '_').replace(/\s+/g, '_').slice(-100) || 'file';
}

// 1. 提交职位申请至 Firestore（附件先上传至 Cloud Storage 私有目录，仅管理员可读取）
export async function submitJobApplication(data: JobApplicationData, files: File[] = []): Promise<string> {
  const user = await ensureAuthenticated();
  const problem = validateApplicationFiles(files);
  if (problem) throw new Error(problem);

  const appRef = doc(collection(db, 'job_applications'));
  const documents: ApplicationDocument[] = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const contentType = resolveContentType(file)!;
    const path = 'applications/' + user.uid + '/' + appRef.id + '/' + (i + 1) + '-' + safeFileName(file.name);
    await uploadBytes(storageRef(storage, path), file, { contentType });
    documents.push({ name: file.name, path, size: file.size, contentType });
  }

  await setDoc(appRef, {
    ...data,
    applicantUid: user.uid,
    createdAt: serverTimestamp(),
    status: 'received',
    documents,
  });
  return appRef.id;
}

// 1b. 公开招聘职位（由管理员在后台维护）
export interface PublicVacancy {
  id: string;
  title: string;
  department: string;
  type: '全职 (Full-time)' | '兼职 (Part-time)';
  requirements: string[];
  responsibilities: string[];
  deadline: string;
  urgent?: boolean;
  status: 'open' | 'closed';
  order: number;
}

export function subscribeToVacancies(
  onUpdate: (vacancies: PublicVacancy[]) => void,
  onError?: (error: Error) => void
) {
  return onSnapshot(
    collection(db, 'vacancies'),
    (snapshot) => {
      const items: PublicVacancy[] = snapshot.docs.map((d) => {
        const v = d.data();
        return {
          id: d.id,
          title: v.title || '',
          department: v.department || '',
          type: v.type === '兼职 (Part-time)' ? '兼职 (Part-time)' : '全职 (Full-time)',
          requirements: Array.isArray(v.requirements) ? v.requirements : [],
          responsibilities: Array.isArray(v.responsibilities) ? v.responsibilities : [],
          deadline: v.deadline || '',
          urgent: !!v.urgent,
          status: v.status === 'closed' ? 'closed' : 'open',
          order: typeof v.order === 'number' ? v.order : 0,
        };
      });
      items.sort((x, y) => x.order - y.order);
      onUpdate(items);
    },
    (err) => {
      console.error('Failed to subscribe to vacancies:', err);
      if (onError) onError(err);
    }
  );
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

// ---- 公开：校内新闻（由管理后台维护）----
export const NEWS_CATEGORIES: NewsItem['category'][] = ['学术成就', '校务公告', '学生活动', '文娱体育', '外界交流'];

/** Returns a cleaned https Facebook post URL, or '' if the text is not one (only facebook.com / fb.com / fb.watch are accepted). */
export function cleanFacebookUrl(raw: string | undefined | null): string {
  const text = (raw || '').trim();
  if (!text) return '';
  try {
    const u = new URL(text);
    const host = u.hostname.toLowerCase();
    const ok = /(^|\.)facebook\.com$/.test(host) || /(^|\.)fb\.com$/.test(host) || host === 'fb.watch';
    if (u.protocol !== 'https:' || !ok) return '';
    return u.toString();
  } catch {
    return '';
  }
}

export function toNewsItem(id: string, d: Record<string, any>): NewsItem & { featured: boolean; published: boolean; imagePath?: string } {
  return {
    facebookUrl: cleanFacebookUrl(d.facebookUrl) || undefined,
    id,
    title: d.title || '',
    date: d.date || '',
    category: NEWS_CATEGORIES.includes(d.category) ? d.category : '校务公告',
    summary: d.summary || '',
    content: d.content || '',
    image: d.image || '',
    featured: !!d.featured,
    published: d.published === true,
    imagePath: d.imagePath || undefined,
  };
}

/**
 * Emits the published news from Firestore, or null while the news has not been handed over to the admin area
 * (the site then keeps showing its built-in news). Once an admin imports/creates news, Firestore is the source.
 */
export function subscribeToNews(onUpdate: (items: NewsItem[] | null) => void) {
  let managed: boolean | null = null;
  let items: NewsItem[] = [];
  const emit = () => {
    if (managed === null) return;
    onUpdate(managed ? items : null);
  };
  const stopSettings = onSnapshot(
    doc(db, 'site_settings', 'content'),
    (snap) => {
      managed = !!snap.data()?.newsManaged;
      emit();
    },
    () => {
      managed = false;
      emit();
    }
  );
  const stopNews = onSnapshot(
    query(collection(db, 'news'), where('published', '==', true)),
    (snap) => {
      items = snap.docs.map((d) => toNewsItem(d.id, d.data()) as NewsItem);
      items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
      emit();
    },
    (err) => console.error('news subscription error:', err)
  );
  return () => {
    stopSettings();
    stopNews();
  };
}
