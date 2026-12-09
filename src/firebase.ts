import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const MAX_SUGGESTION_LENGTH = 1000;
export const MAX_SENDER_NAME_LENGTH = 120;
export const MAX_SENDER_EMAIL_LENGTH = 254;
export const SENDER_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MAX_VIDEO_TITLE_LENGTH = 200;
export const MAX_VIDEO_CATEGORY_LENGTH = 80;
export const MAX_VIDEO_YOUTUBE_URL_LENGTH = 300;
export const MAX_VIDEO_DIRECT_URL_LENGTH = 500;
export const MAX_SESSION_ID_LENGTH = 128;
export const MAX_DEVICE_SUMMARY_LENGTH = 120;

export function generateVisitorSessionId(): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9_-]/g, '')
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  return `vs_${randomPart}`.slice(0, MAX_SESSION_ID_LENGTH);
}

export function getDeviceSummary(): string {
  if (typeof navigator === 'undefined') return 'Web Browser';
  const ua = navigator.userAgent || '';

  let os = 'Desktop';
  if (/Android/i.test(ua)) os = 'Android';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/Chrome|CriOS/i.test(ua)) browser = 'Chrome';
  else if (/Firefox|FxiOS/i.test(ua)) browser = 'Firefox';
  else if (/Safari/i.test(ua)) browser = 'Safari';

  const summary = `${os} · ${browser}`.trim().slice(0, MAX_DEVICE_SUMMARY_LENGTH);
  return summary || 'Web Browser';
}

export const ADMIN_EMAIL = 'medrec.projectteam@gmail.com';
export const ADMIN_EMAILS = [
  'alyisekarlintang@mail.ugm.ac.id',
  'medrec.projectteam@gmail.com',
] as const;

export function getAdminUserEmail(user: User | null | undefined): string | null {
  if (!user) return null;
  if (user.email) return user.email.trim().toLowerCase();
  const providerWithEmail = user.providerData?.find((p) => Boolean(p.email));
  return providerWithEmail?.email ? providerWithEmail.email.trim().toLowerCase() : null;
}

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return (ADMIN_EMAILS as readonly string[]).includes(normalized);
}

export function isAuthorizedAdminUser(user: User | null | undefined): boolean {
  if (!user) return false;
  const email = getAdminUserEmail(user);
  const hasVerifiedGoogle =
    Boolean(user.emailVerified) ||
    Boolean(user.providerData?.some((p) => p.providerId === 'google.com' && Boolean(p.email)));
  return Boolean(email && hasVerifiedGoogle && isAdminEmail(email));
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
