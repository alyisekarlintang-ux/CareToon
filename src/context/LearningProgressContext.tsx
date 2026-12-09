import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import {
  getAdminFlowSteps,
  getJknFaqs,
  getJknFlowSteps,
  getK3SafetyGuidelines,
} from '../data/careToonData';

interface StoredProgress {
  adminSteps: number[];
  jknSteps: number[];
  jknFaqs: string[];
  k3Topics: string[];
}

interface ModuleStats {
  completed: number;
  total: number;
  percent: number;
  isComplete: boolean;
}

interface LearningProgressContextValue {
  adminReadSteps: number[];
  jknReadSteps: number[];
  jknReadFaqs: string[];
  k3ReadTopics: string[];
  markAdminStepRead: (stepNumber: number) => void;
  markJknStepRead: (stepNumber: number) => void;
  markJknFaqRead: (faqId: string) => void;
  markK3TopicRead: (topicId: string) => void;
  adminStats: ModuleStats;
  jknStats: ModuleStats;
  k3Stats: ModuleStats;
  getStatsByTargetId: (targetId: string) => ModuleStats;
  resetSectionProgress: (section: 'admin' | 'jkn' | 'k3') => void;
}

const STORAGE_KEY = 'caretoon_learning_progress_v1';

const DEFAULT_PROGRESS: StoredProgress = {
  adminSteps: [],
  jknSteps: [],
  jknFaqs: [],
  k3Topics: [],
};

const ADMIN_TOTAL = getAdminFlowSteps('id').length;
const JKN_STEPS_TOTAL = getJknFlowSteps('id').length;
const JKN_FAQS_TOTAL = getJknFaqs('id').length;
const JKN_TOTAL = JKN_STEPS_TOTAL + JKN_FAQS_TOTAL;
const K3_TOTAL = getK3SafetyGuidelines('id').length;

function toStats(completed: number, total: number): ModuleStats {
  const safeTotal = Math.max(1, total);
  const clamped = Math.min(safeTotal, Math.max(0, completed));
  const percent = Math.round((clamped / safeTotal) * 100);
  return {
    completed: clamped,
    total: safeTotal,
    percent,
    isComplete: clamped >= safeTotal,
  };
}

const LearningProgressContext = createContext<LearningProgressContextValue | undefined>(
  undefined
);

export function LearningProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StoredProgress>(() => {
    if (typeof window === 'undefined') return DEFAULT_PROGRESS;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<StoredProgress>;
      return {
        adminSteps: Array.isArray(parsed.adminSteps) ? parsed.adminSteps : [],
        jknSteps: Array.isArray(parsed.jknSteps) ? parsed.jknSteps : [],
        jknFaqs: Array.isArray(parsed.jknFaqs) ? parsed.jknFaqs : [],
        k3Topics: Array.isArray(parsed.k3Topics) ? parsed.k3Topics : [],
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const markAdminStepRead = useCallback((stepNumber: number) => {
    setProgress((prev) => {
      if (prev.adminSteps.includes(stepNumber)) return prev;
      return { ...prev, adminSteps: [...prev.adminSteps, stepNumber] };
    });
  }, []);

  const markJknStepRead = useCallback((stepNumber: number) => {
    setProgress((prev) => {
      if (prev.jknSteps.includes(stepNumber)) return prev;
      return { ...prev, jknSteps: [...prev.jknSteps, stepNumber] };
    });
  }, []);

  const markJknFaqRead = useCallback((faqId: string) => {
    setProgress((prev) => {
      if (prev.jknFaqs.includes(faqId)) return prev;
      return { ...prev, jknFaqs: [...prev.jknFaqs, faqId] };
    });
  }, []);

  const markK3TopicRead = useCallback((topicId: string) => {
    setProgress((prev) => {
      if (prev.k3Topics.includes(topicId)) return prev;
      return { ...prev, k3Topics: [...prev.k3Topics, topicId] };
    });
  }, []);

  const resetSectionProgress = useCallback((section: 'admin' | 'jkn' | 'k3') => {
    setProgress((prev) => {
      if (section === 'admin') return { ...prev, adminSteps: [] };
      if (section === 'jkn') return { ...prev, jknSteps: [], jknFaqs: [] };
      return { ...prev, k3Topics: [] };
    });
  }, []);

  const adminStats = toStats(progress.adminSteps.length, ADMIN_TOTAL);
  const jknStats = toStats(progress.jknSteps.length + progress.jknFaqs.length, JKN_TOTAL);
  const k3Stats = toStats(progress.k3Topics.length, K3_TOTAL);

  const getStatsByTargetId = useCallback(
    (targetId: string): ModuleStats => {
      if (targetId === 'administration-flow') return adminStats;
      if (targetId === 'jkn-registration') return jknStats;
      return k3Stats;
    },
    [adminStats, jknStats, k3Stats]
  );

  return (
    <LearningProgressContext.Provider
      value={{
        adminReadSteps: progress.adminSteps,
        jknReadSteps: progress.jknSteps,
        jknReadFaqs: progress.jknFaqs,
        k3ReadTopics: progress.k3Topics,
        markAdminStepRead,
        markJknStepRead,
        markJknFaqRead,
        markK3TopicRead,
        adminStats,
        jknStats,
        k3Stats,
        getStatsByTargetId,
        resetSectionProgress,
      }}
    >
      {children}
    </LearningProgressContext.Provider>
  );
}

export function useLearningProgress(): LearningProgressContextValue {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) {
    throw new Error('useLearningProgress must be used within a LearningProgressProvider');
  }
  return ctx;
}
