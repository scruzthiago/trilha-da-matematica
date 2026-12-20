import { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_QUESTIONS, BLOCKS, TOTAL_LESSONS, TOTAL_QUESTIONS } from '../data';

const STORAGE_KEY = 'caderno_matematica_state_v2';
const SKETCH_STORAGE_KEY = 'caderno_matematica_sketches_v2';

/**
 * Storage adapter pattern:
 * Isolates persistence so Firebase Firestore (or IndexedDB/REST) can be plugged in
 * later by swapping this adapter without refactoring any UI component.
 */
const memoryFallback = {};

function checkNativeStorage() {
  try {
    const testKey = '__caderno_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

const hasNativeStorage = typeof window !== 'undefined' ? checkNativeStorage() : false;

export const localStorageAdapter = {
  get(key, fallback) {
    try {
      const raw = hasNativeStorage
        ? window.localStorage.getItem(key)
        : Object.prototype.hasOwnProperty.call(memoryFallback, key)
          ? memoryFallback[key]
          : null;
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      const serialized = JSON.stringify(value);
      memoryFallback[key] = serialized;
      if (hasNativeStorage) {
        window.localStorage.setItem(key, serialized);
      }
      return true;
    } catch {
      // e.g. QuotaExceededError on large sketches — never crash the app
      return false;
    }
  },
  remove(key) {
    try {
      delete memoryFallback[key];
      if (hasNativeStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // ignore
    }
  },
};

function detectPreferredTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

const DEFAULT_PROGRESS = {
  currentView: 'inicio',
  readTopics: [],
  bridgeDone: [],
  answers: {},
  simuladoFilter: 'all',
  penOnlyMode: false,
  theme: 'light',
};

function loadInitialProgress(adapter) {
  const saved = adapter.get(STORAGE_KEY, null);
  if (saved && typeof saved === 'object') {
    return {
      ...DEFAULT_PROGRESS,
      ...saved,
      readTopics: Array.isArray(saved.readTopics) ? saved.readTopics : [],
      bridgeDone: Array.isArray(saved.bridgeDone) ? saved.bridgeDone : [],
      answers: saved.answers && typeof saved.answers === 'object' ? saved.answers : {},
    };
  }
  return {
    ...DEFAULT_PROGRESS,
    theme: detectPreferredTheme(),
  };
}

/**
 * Centralized hook for learning progress, quiz answers, theme, stylus mode, and sketches.
 */
export function useProgress(adapter = localStorageAdapter) {
  const [state, setState] = useState(() => loadInitialProgress(adapter));
  const [sketches, setSketches] = useState(() => {
    const saved = adapter.get(SKETCH_STORAGE_KEY, {});
    return saved && typeof saved === 'object' ? saved : {};
  });

  // Sync progress state to storage
  useEffect(() => {
    adapter.set(STORAGE_KEY, state);
  }, [adapter, state]);

  // Sync sketches to storage
  useEffect(() => {
    adapter.set(SKETCH_STORAGE_KEY, sketches);
  }, [adapter, sketches]);

  // Sync theme class on <html>
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
    }
  }, [state.theme]);

  const navigateTo = useCallback((viewId) => {
    setState((prev) => ({ ...prev, currentView: viewId }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const togglePenOnlyMode = useCallback(() => {
    setState((prev) => ({ ...prev, penOnlyMode: !prev.penOnlyMode }));
  }, []);

  const toggleReadTopic = useCallback((topicId) => {
    setState((prev) => {
      const exists = prev.readTopics.includes(topicId);
      const readTopics = exists
        ? prev.readTopics.filter((id) => id !== topicId)
        : [...prev.readTopics, topicId];
      return { ...prev, readTopics };
    });
  }, []);

  const toggleBridgeStep = useCallback((stepId) => {
    setState((prev) => {
      const exists = prev.bridgeDone.includes(stepId);
      const bridgeDone = exists
        ? prev.bridgeDone.filter((id) => id !== stepId)
        : [...prev.bridgeDone, stepId];
      return { ...prev, bridgeDone };
    });
  }, []);

  const answerQuestion = useCallback((questionId, optionIndex) => {
    setState((prev) => {
      if (prev.answers[questionId] !== undefined) return prev;
      return {
        ...prev,
        answers: { ...prev.answers, [questionId]: optionIndex },
      };
    });
  }, []);

  const retryQuestion = useCallback((questionId) => {
    setState((prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[questionId];
      return { ...prev, answers: nextAnswers };
    });
  }, []);

  const setSimuladoFilter = useCallback((filter) => {
    setState((prev) => ({ ...prev, simuladoFilter: filter }));
  }, []);

  const resetSimulado = useCallback(() => {
    setState((prev) => ({ ...prev, answers: {} }));
  }, []);

  const saveSketch = useCallback((questionId, dataUrl) => {
    setSketches((prev) => {
      if (!dataUrl) {
        if (!(questionId in prev)) return prev;
        const next = { ...prev };
        delete next[questionId];
        return next;
      }
      return { ...prev, [questionId]: dataUrl };
    });
  }, []);

  const resetAll = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_PROGRESS,
      theme: prev.theme,
      penOnlyMode: prev.penOnlyMode,
      currentView: 'inicio',
    }));
    setSketches({});
  }, []);

  const metrics = useMemo(() => {
    const readCount = state.readTopics.length;
    const answeredIds = Object.keys(state.answers);
    const answeredCount = answeredIds.length;

    let correctCount = 0;
    answeredIds.forEach((id) => {
      const q = ALL_QUESTIONS.find((item) => item.id === id);
      if (q && state.answers[id] === q.correctIndex) correctCount++;
    });

    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    const globalPercent = Math.round(
      ((readCount + answeredCount) / (TOTAL_LESSONS + TOTAL_QUESTIONS)) * 100
    );

    const blocks = BLOCKS.map((block) => {
      const totalBlockLessons = block.lessons.length;
      const readBlockLessons = block.lessons.filter((l) =>
        state.readTopics.includes(l.id)
      ).length;
      const totalBlockQuestions = block.questions.length;
      const answeredBlockQuestions = block.questions.filter(
        (q) => state.answers[q.id] !== undefined
      ).length;
      const correctBlockQuestions = block.questions.filter(
        (q) => state.answers[q.id] === q.correctIndex
      ).length;
      const percent = Math.round(
        ((readBlockLessons + answeredBlockQuestions) /
          (totalBlockLessons + totalBlockQuestions)) *
          100
      );
      const lessonsPercent = Math.round((readBlockLessons / totalBlockLessons) * 100);

      return {
        id: block.id,
        name: block.name,
        title: block.title,
        subtitle: block.subtitle,
        rangeLabel: block.rangeLabel,
        color: block.color,
        firstLessonId: block.lessons[0]?.id || 'inicio',
        readCount: readBlockLessons,
        totalLessons: totalBlockLessons,
        answeredCount: answeredBlockQuestions,
        correctCount: correctBlockQuestions,
        totalQuestions: totalBlockQuestions,
        lessonsPercent,
        percent,
      };
    });

    return {
      totalLessons: TOTAL_LESSONS,
      readCount,
      totalQuestions: TOTAL_QUESTIONS,
      answeredCount,
      correctCount,
      accuracy,
      globalPercent,
      blocks,
    };
  }, [state.readTopics, state.answers]);

  return {
    state,
    sketches,
    metrics,
    navigateTo,
    toggleTheme,
    togglePenOnlyMode,
    toggleReadTopic,
    toggleBridgeStep,
    answerQuestion,
    retryQuestion,
    setSimuladoFilter,
    resetSimulado,
    saveSketch,
    resetAll,
  };
}
