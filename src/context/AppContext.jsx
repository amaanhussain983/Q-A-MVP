import React, { createContext, useContext, useEffect, useState } from 'react';
import { CERTIFICATIONS } from '../data/certifications';
import { INITIAL_QUESTIONS, INITIAL_SUBMISSIONS } from '../data/questions';

const STORAGE_KEYS = {
  USER: 'iqb_user_v1',
  CERT_PROGRESS: 'iqb_cert_progress_v1',
  QUESTIONS: 'iqb_questions_v1',
  SUBMISSIONS: 'iqb_submissions_v1',
  RECENT: 'iqb_recent_v1',
  MOCK_HISTORY: 'iqb_mock_history_v1'
};

function createInitialCertProgress() {
  const progress = {};
  CERTIFICATIONS.forEach((cert) => {
    progress[cert.id] = {};
    cert.modules.forEach((mod, index) => {
      const isAz900M1 = cert.id === 'az-900' && index === 0;
      const isAz900M2 = cert.id === 'az-900' && index === 1;
      progress[cert.id][mod.id] = {
        unlocked: index === 0 || isAz900M2,
        contentCompleted: isAz900M1,
        assessmentPassed: isAz900M1,
        bestScore: isAz900M1 ? 82 : null,
        lastScore: isAz900M1 ? 82 : null,
        lastAttempt: null
      };
    });
  });
  return progress;
}


function migrateCertificationProgress(progress) {
  if (!progress || typeof progress !== 'object') return createInitialCertProgress();

  const migrated = { ...progress };
  const az900 = { ...(migrated['az-900'] || {}) };
  const oldSecurity = az900['az-900-m3'];
  const oldGovernance = az900['az-900-m4'];

  // AZ-900 now has one combined Security and Governance assessment.
  // A learner is considered to have passed it only if both previous assessments were passed.
  if (oldSecurity || oldGovernance) {
    const bothPassed = Boolean(oldSecurity?.assessmentPassed && oldGovernance?.assessmentPassed);
    const scores = [oldSecurity?.bestScore, oldGovernance?.bestScore]
      .filter((score) => typeof score === 'number');

    az900['az-900-m3'] = {
      unlocked: Boolean(oldSecurity?.unlocked || oldGovernance?.unlocked),
      contentCompleted: Boolean(oldSecurity?.contentCompleted || oldGovernance?.contentCompleted),
      assessmentPassed: bothPassed,
      bestScore: bothPassed && scores.length === 2
        ? Math.round(scores.reduce((total, score) => total + score, 0) / 2)
        : null,
      lastScore: null,
      lastAttempt: null
    };
    delete az900['az-900-m4'];
  }

  migrated['az-900'] = az900;
  return migrated;
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

const DEFAULT_RECENT = [
  {
    id: 'rec-1',
    type: 'module',
    title: 'AZ-900 · Module 2: Azure Services',
    subtitle: 'Compute & Storage fundamentals',
    path: '/certifications/az-900/modules/az-900-m2',
    updatedAt: 'Today'
  },
  {
    id: 'rec-2',
    type: 'question',
    title: 'Explain Spring Boot auto-configuration.',
    subtitle: 'L4 · Spring Boot · MBRDI',
    path: '/interview/question/q-1',
    updatedAt: 'Yesterday'
  }
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [certProgress, setCertProgress] = useState(() =>
    migrateCertificationProgress(readStorage(STORAGE_KEYS.CERT_PROGRESS, createInitialCertProgress()))
  );
  const [questions, setQuestions] = useState(() =>
    readStorage(STORAGE_KEYS.QUESTIONS, INITIAL_QUESTIONS)
  );
  const [submissions, setSubmissions] = useState(() =>
    readStorage(STORAGE_KEYS.SUBMISSIONS, INITIAL_SUBMISSIONS)
  );
  const [recentItems, setRecentItems] = useState(() =>
    readStorage(STORAGE_KEYS.RECENT, DEFAULT_RECENT)
  );
  const [mockHistory, setMockHistory] = useState(() =>
    readStorage(STORAGE_KEYS.MOCK_HISTORY, [])
  );
  const [aiModal, setAiModal] = useState({
    isOpen: false,
    title: '',
    topic: '',
    mode: 'general'
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEYS.USER);
    } catch {
      // ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CERT_PROGRESS, JSON.stringify(certProgress));
    } catch {
      // ignore
    }
  }, [certProgress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
    } catch {
      // ignore
    }
  }, [questions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
    } catch {
      // ignore
    }
  }, [submissions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentItems));
    } catch {
      // ignore
    }
  }, [recentItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MOCK_HISTORY, JSON.stringify(mockHistory));
    } catch {
      // ignore
    }
  }, [mockHistory]);

  const makeInitials = (name) => {
    const parts = (name || 'Employee').trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  };

  const login = ({ identifier, name, role = 'employee' }) => {
    const cleanName =
      name?.trim() ||
      (identifier?.includes('@')
        ? identifier
            .split('@')[0]
            .split(/[._-]/)
            .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
            .join(' ')
        : identifier?.trim() || 'John Doe');
    const cleanEmail = identifier?.includes('@')
      ? identifier.trim()
      : `${cleanName.toLowerCase().replace(/\s+/g, '.')}@deloitte.com`;

    setUser({
      name: cleanName,
      email: cleanEmail,
      initials: makeInitials(cleanName),
      role
    });
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (nextRole) => {
    setUser((prev) => (prev ? { ...prev, role: nextRole } : null));
  };

  const addRecentItem = (item) => {
    setRecentItems((prev) => {
      const filtered = prev.filter((entry) => entry.path !== item.path);
      return [{ ...item, updatedAt: 'Just now' }, ...filtered].slice(0, 5);
    });
  };

  const markModuleContentComplete = (certId, moduleId) => {
    setCertProgress((prev) => {
      const certMap = prev[certId] || {};
      const current = certMap[moduleId] || { unlocked: true };
      return {
        ...prev,
        [certId]: {
          ...certMap,
          [moduleId]: {
            ...current,
            unlocked: true,
            contentCompleted: true
          }
        }
      };
    });
  };

  const submitModuleAssessment = (certId, moduleId, selectedAnswers) => {
    const cert = CERTIFICATIONS.find((c) => c.id === certId);
    const modIndex = cert ? cert.modules.findIndex((m) => m.id === moduleId) : -1;
    if (!cert || modIndex === -1) return null;

    const mod = cert.modules[modIndex];
    const total = mod.questions.length;
    let correctCount = 0;

    const breakdown = mod.questions.map((q, idx) => {
      const userAnswerIndex = selectedAnswers[q.id];
      const isCorrect = userAnswerIndex === q.correctIndex;
      if (isCorrect) correctCount += 1;
      return {
        ...q,
        number: idx + 1,
        userAnswerIndex,
        isCorrect
      };
    });

    const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = score >= (cert.passScore || 70);
    const nextModule = cert.modules[modIndex + 1] || null;

    const attemptRecord = {
      score,
      correctCount,
      total,
      passed,
      breakdown,
      nextModuleId: nextModule ? nextModule.id : null,
      nextModuleTitle: nextModule ? nextModule.title : null,
      timestamp: new Date().toISOString()
    };

    setCertProgress((prev) => {
      const certMap = { ...(prev[certId] || {}) };
      const current = certMap[moduleId] || { unlocked: true };
      const prevBest = current.bestScore ?? 0;

      certMap[moduleId] = {
        ...current,
        unlocked: true,
        contentCompleted: passed ? true : current.contentCompleted,
        assessmentPassed: passed ? true : current.assessmentPassed,
        bestScore: passed || score > prevBest ? Math.max(score, prevBest) : current.bestScore,
        lastScore: score,
        lastAttempt: attemptRecord
      };

      // Sequential module unlock logic: unlock next module ONLY if passed
      if (passed && nextModule) {
        const existingNext = certMap[nextModule.id] || {};
        certMap[nextModule.id] = {
          ...existingNext,
          unlocked: true
        };
      }

      return {
        ...prev,
        [certId]: certMap
      };
    });

    return attemptRecord;
  };

  const resetCertificationProgress = (certId) => {
    const cert = CERTIFICATIONS.find((c) => c.id === certId);
    if (!cert) return;
    setCertProgress((prev) => {
      const resetMap = {};
      cert.modules.forEach((mod, idx) => {
        resetMap[mod.id] = {
          unlocked: idx === 0,
          contentCompleted: false,
          assessmentPassed: false,
          bestScore: null,
          lastScore: null,
          lastAttempt: null
        };
      });
      return { ...prev, [certId]: resetMap };
    });
  };

  const submitQuestion = ({ question, technology, account, level, difficulty, suggestedAnswer, tags }) => {
    const parsedTags = (tags || '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const newSubmission = {
      id: `sub-${Date.now()}`,
      question: question.trim(),
      technology,
      account,
      level,
      difficulty: difficulty || 'Medium',
      suggestedAnswer:
        suggestedAnswer?.trim() ||
        'Community-submitted interview question. Suggested answer pending reviewer refinement.',
      tags: parsedTags.length > 0 ? parsedTags : [technology.toLowerCase()],
      submittedBy: user?.name || 'John Doe',
      submittedAt: new Date().toISOString().slice(0, 10),
      status: 'Pending'
    };

    setSubmissions((prev) => [newSubmission, ...prev]);
    return newSubmission;
  };

  const approveSubmission = (submissionId) => {
    const target = submissions.find((s) => s.id === submissionId);
    if (!target) return;

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? { ...s, status: 'Approved', reviewedAt: new Date().toISOString().slice(0, 10) }
          : s
      )
    );

    setQuestions((prev) => {
      const exists = prev.some((q) => q.sourceSubmissionId === submissionId);
      if (exists) return prev;
      const newQuestion = {
        id: `q-approved-${Date.now()}`,
        sourceSubmissionId: submissionId,
        question: target.question,
        technology: target.technology,
        account: target.account,
        level: target.level,
        difficulty: target.difficulty || 'Medium',
        tags: target.tags || [],
        suggestedAnswer: target.suggestedAnswer,
        aiExplanation: `Reviewed and approved for ${target.account} (${target.level} · ${target.technology}). Focus on structured architecture reasoning, trade-offs, and production edge cases when answering.`,
        similarIds: [],
        askedDate: target.submittedAt
      };
      return [newQuestion, ...prev];
    });
  };

  const rejectSubmission = (submissionId, reason = 'Did not meet repository guidelines.') => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              status: 'Rejected',
              reviewNote: reason,
              reviewedAt: new Date().toISOString().slice(0, 10)
            }
          : s
      )
    );

    // Ensure rejected submissions are never kept in the Question Bank Repository
    setQuestions((prev) => prev.filter((q) => q.sourceSubmissionId !== submissionId));
  };

  const recordMockTestResult = (result) => {
    setMockHistory((prev) => [result, ...prev].slice(0, 10));
  };

  const openAiAssistant = ({ title, topic = '', mode = 'general' }) => {
    setAiModal({ isOpen: true, title, topic, mode });
  };

  const closeAiAssistant = () => {
    setAiModal((prev) => ({ ...prev, isOpen: false }));
  };

  const value = {
    user,
    login,
    logout,
    switchRole,
    certProgress,
    markModuleContentComplete,
    submitModuleAssessment,
    resetCertificationProgress,
    questions,
    submissions,
    submitQuestion,
    approveSubmission,
    rejectSubmission,
    recentItems,
    addRecentItem,
    mockHistory,
    recordMockTestResult,
    aiModal,
    openAiAssistant,
    closeAiAssistant
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
