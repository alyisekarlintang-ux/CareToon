import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { useLanguage } from './LanguageContext';
import {
  auth,
  db,
  generateVisitorSessionId,
  getAdminUserEmail,
  getDeviceSummary,
  googleProvider,
  handleFirestoreError,
  isAdminEmail,
  isAuthorizedAdminUser,
  MAX_SENDER_EMAIL_LENGTH,
  MAX_SENDER_NAME_LENGTH,
  MAX_SESSION_ID_LENGTH,
  OperationType,
  SENDER_EMAIL_PATTERN,
} from '../firebase';

export interface VisitorUser {
  name: string;
  email: string;
  sessionId: string;
}

export interface AdminSignInResult {
  ok: boolean;
  errorCode?: string;
}

export type AdminModalTab = 'suggestions' | 'sessions';

interface UserSessionContextValue {
  visitor: VisitorUser | null;
  loginVisitor: (name: string, email: string) => void;
  logoutVisitor: () => void;
  adminUser: User | null;
  adminEmail: string | null;
  isAuthReady: boolean;
  isAdmin: boolean;
  isVisitorAdminEmail: boolean;
  signInAdmin: () => Promise<AdminSignInResult>;
  signOutAdmin: () => Promise<void>;
  adminModalTab: AdminModalTab | null;
  openAdminModal: (tab?: AdminModalTab) => void;
  closeAdminModal: () => void;
}

const STORAGE_KEY = 'caretoon_visitor_user_v1';
const SYNCED_SESSION_KEY = 'caretoon_visitor_synced_sid_v1';
const SESSION_HEARTBEAT_MS = 120_000;
const SESSION_ID_REGEX = /^[a-zA-Z0-9_-]+$/;

const UserSessionContext = createContext<UserSessionContextValue | undefined>(undefined);

function loadStoredVisitor(): VisitorUser | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      'name' in parsed &&
      'email' in parsed &&
      typeof parsed.name === 'string' &&
      typeof parsed.email === 'string'
    ) {
      const cleanName = parsed.name.trim().slice(0, MAX_SENDER_NAME_LENGTH);
      const cleanEmail = parsed.email.trim().toLowerCase().slice(0, MAX_SENDER_EMAIL_LENGTH);
      const rawSessionId =
        'sessionId' in parsed && typeof parsed.sessionId === 'string' ? parsed.sessionId.trim() : '';
      const sessionId =
        rawSessionId.length >= 1 &&
        rawSessionId.length <= MAX_SESSION_ID_LENGTH &&
        SESSION_ID_REGEX.test(rawSessionId)
          ? rawSessionId
          : generateVisitorSessionId();
      if (cleanName.length >= 1 && SENDER_EMAIL_PATTERN.test(cleanEmail)) {
        if (sessionId !== rawSessionId) {
          try {
            window.localStorage.setItem(
              STORAGE_KEY,
              JSON.stringify({ name: cleanName, email: cleanEmail, sessionId })
            );
          } catch {
            // Ignore storage errors
          }
        }
        return { name: cleanName, email: cleanEmail, sessionId };
      }
    }
    return null;
  } catch {
    return null;
  }
}

function getSyncedSessionId(): string | null {
  try {
    return window.localStorage.getItem(SYNCED_SESSION_KEY);
  } catch {
    return null;
  }
}

function setSyncedSessionId(sessionId: string | null) {
  try {
    if (sessionId) {
      window.localStorage.setItem(SYNCED_SESSION_KEY, sessionId);
    } else {
      window.localStorage.removeItem(SYNCED_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function getFirestoreErrorCode(error: unknown): string {
  if (error && typeof error === 'object' && 'code' in error && typeof error.code === 'string') {
    return error.code;
  }
  return '';
}

export function UserSessionProvider({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const [visitor, setVisitor] = useState<VisitorUser | null>(() => loadStoredVisitor());
  const [adminUser, setAdminUser] = useState<User | null>(auth.currentUser);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [adminModalTab, setAdminModalTab] = useState<AdminModalTab | null>(null);
  const terminatedSessionRef = useRef<string | null>(null);
  const syncingSessionRef = useRef<string | null>(null);

  const openAdminModal = (tab: AdminModalTab = 'suggestions') => {
    setAdminModalTab(tab);
  };

  const closeAdminModal = () => {
    setAdminModalTab(null);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setAdminUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const adminEmail = getAdminUserEmail(adminUser);
  const isAdmin = isAuthorizedAdminUser(adminUser);
  const isVisitorAdminEmail = Boolean(visitor && isAdminEmail(visitor.email));

  const createSessionDoc = async (target: VisitorUser, verifiedAdmin: boolean) => {
    const path = `visitorSessions/${target.sessionId}`;
    try {
      await setDoc(doc(db, 'visitorSessions', target.sessionId), {
        sessionId: target.sessionId,
        visitorName: target.name,
        visitorEmail: target.email,
        status: 'active',
        language: lang,
        deviceSummary: getDeviceSummary(),
        isAdminVerified: verifiedAdmin,
        loggedInAt: serverTimestamp(),
        lastActiveAt: serverTimestamp(),
      });
      setSyncedSessionId(target.sessionId);
      terminatedSessionRef.current = null;
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch {
        // Structured log emitted without blocking UI
      }
    }
  };

  const updateSessionDoc = async (
    target: VisitorUser,
    status: 'active' | 'signed_out',
    verifiedAdmin: boolean
  ) => {
    if (terminatedSessionRef.current === target.sessionId) return;
    const path = `visitorSessions/${target.sessionId}`;
    try {
      await updateDoc(doc(db, 'visitorSessions', target.sessionId), {
        status,
        language: lang,
        deviceSummary: getDeviceSummary(),
        isAdminVerified: verifiedAdmin,
        lastActiveAt: serverTimestamp(),
      });
    } catch (error) {
      const code = getFirestoreErrorCode(error);
      if (status === 'active' && code === 'not-found') {
        await createSessionDoc(target, verifiedAdmin);
        return;
      }
      if (code === 'permission-denied') {
        terminatedSessionRef.current = target.sessionId;
      }
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch {
        // Structured log emitted without blocking UI
      }
    }
  };

  // Sync visitor session creation/status & keep heartbeat alive while active
  useEffect(() => {
    if (!isAuthReady || !visitor) return;
    let isDisposed = false;

    const ensureSynced = async () => {
      if (isDisposed || syncingSessionRef.current === visitor.sessionId) return;
      syncingSessionRef.current = visitor.sessionId;
      try {
        const alreadyCreated = getSyncedSessionId() === visitor.sessionId;
        if (alreadyCreated) {
          await updateSessionDoc(visitor, 'active', isAdmin);
        } else {
          await createSessionDoc(visitor, isAdmin);
        }
      } finally {
        if (syncingSessionRef.current === visitor.sessionId) {
          syncingSessionRef.current = null;
        }
      }
    };

    void ensureSynced();

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void updateSessionDoc(visitor, 'active', isAdmin);
      }
    }, SESSION_HEARTBEAT_MS);

    return () => {
      isDisposed = true;
      window.clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthReady, visitor?.sessionId, visitor?.email, visitor?.name, isAdmin, lang]);

  const loginVisitor = (name: string, email: string) => {
    const cleanName = name.trim().slice(0, MAX_SENDER_NAME_LENGTH);
    const cleanEmail = email.trim().toLowerCase().slice(0, MAX_SENDER_EMAIL_LENGTH);
    if (!cleanName || !SENDER_EMAIL_PATTERN.test(cleanEmail)) return;

    if (visitor && getSyncedSessionId() === visitor.sessionId) {
      void updateSessionDoc(visitor, 'signed_out', isAdmin);
    }

    const sessionId = generateVisitorSessionId();
    const nextUser: VisitorUser = { name: cleanName, email: cleanEmail, sessionId };
    setSyncedSessionId(null);
    terminatedSessionRef.current = null;
    setVisitor(nextUser);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const logoutVisitor = () => {
    if (visitor && getSyncedSessionId() === visitor.sessionId) {
      void updateSessionDoc(visitor, 'signed_out', isAdmin);
    }
    setSyncedSessionId(null);
    setVisitor(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors cleanly
    }
  };

  const signInAdmin = async (): Promise<AdminSignInResult> => {
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const authorized = isAuthorizedAdminUser(credential.user);
      return {
        ok: authorized,
        errorCode: authorized ? undefined : 'unauthorized-email',
      };
    } catch (error) {
      const errorCode =
        error && typeof error === 'object' && 'code' in error && typeof error.code === 'string'
          ? error.code
          : 'auth-failed';
      return { ok: false, errorCode };
    }
  };

  const signOutAdmin = async (): Promise<void> => {
    if (visitor && getSyncedSessionId() === visitor.sessionId) {
      await updateSessionDoc(visitor, 'active', false);
    }
    await signOut(auth);
  };

  return (
    <UserSessionContext.Provider
      value={{
        visitor,
        loginVisitor,
        logoutVisitor,
        adminUser,
        adminEmail,
        isAuthReady,
        isAdmin,
        isVisitorAdminEmail,
        signInAdmin,
        signOutAdmin,
        adminModalTab,
        openAdminModal,
        closeAdminModal,
      }}
    >
      {children}
    </UserSessionContext.Provider>
  );
}

export function useUserSession() {
  const context = useContext(UserSessionContext);
  if (!context) {
    throw new Error('useUserSession must be used within a UserSessionProvider');
  }
  return context;
}
