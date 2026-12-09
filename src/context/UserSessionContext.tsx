import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  auth,
  getAdminUserEmail,
  googleProvider,
  isAdminEmail,
  isAuthorizedAdminUser,
  MAX_SENDER_EMAIL_LENGTH,
  MAX_SENDER_NAME_LENGTH,
  SENDER_EMAIL_PATTERN,
} from '../firebase';

export interface VisitorUser {
  name: string;
  email: string;
}

export interface AdminSignInResult {
  ok: boolean;
  errorCode?: string;
}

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
}

const STORAGE_KEY = 'caretoon_visitor_user_v1';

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
      if (cleanName.length >= 1 && SENDER_EMAIL_PATTERN.test(cleanEmail)) {
        return { name: cleanName, email: cleanEmail };
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function UserSessionProvider({ children }: { children: ReactNode }) {
  const [visitor, setVisitor] = useState<VisitorUser | null>(() => loadStoredVisitor());
  const [adminUser, setAdminUser] = useState<User | null>(auth.currentUser);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setAdminUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const loginVisitor = (name: string, email: string) => {
    const cleanName = name.trim().slice(0, MAX_SENDER_NAME_LENGTH);
    const cleanEmail = email.trim().toLowerCase().slice(0, MAX_SENDER_EMAIL_LENGTH);
    if (!cleanName || !SENDER_EMAIL_PATTERN.test(cleanEmail)) return;
    const nextUser: VisitorUser = { name: cleanName, email: cleanEmail };
    setVisitor(nextUser);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const logoutVisitor = () => {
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
    await signOut(auth);
  };

  const adminEmail = getAdminUserEmail(adminUser);
  const isAdmin = isAuthorizedAdminUser(adminUser);
  const isVisitorAdminEmail = Boolean(visitor && isAdminEmail(visitor.email));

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
