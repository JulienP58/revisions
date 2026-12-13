import { useCallback, useEffect, useState } from 'react';
import { ExamHistoryEntry, MistakeRecord, ModuleId, UserProgress } from '../types';
import { FLASHCARDS } from '../data/flashcards';

const STORAGE_KEY = 'archi_lab_xlg5ie290_v1';

const defaultModuleStats = (): UserProgress['moduleStats'] => ({
  m1: { answered: 0, correct: 0 },
  m2: { answered: 0, correct: 0 },
  m3: { answered: 0, correct: 0 },
  m4: { answered: 0, correct: 0 },
  m5: { answered: 0, correct: 0 },
  m6: { answered: 0, correct: 0 },
  m7: { answered: 0, correct: 0 },
});

const INITIAL_PROGRESS: UserProgress = {
  xp: 0,
  streak: 0,
  bestStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  moduleStats: defaultModuleStats(),
  flashcards: {},
  completedExercises: [],
  completedRiscv: [],
  bestSpeedTfScore: 0,
  bestMatchTimes: {},
  mistakes: [],
  examHistory: [],
  darkMode: false,
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      moduleStats: { ...defaultModuleStats(), ...(parsed.moduleStats || {}) },
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  const toggleDarkMode = useCallback(() => {
    setProgress((p) => ({ ...p, darkMode: !p.darkMode }));
  }, []);

  const recordAnswer = useCallback(
    (
      moduleId: ModuleId,
      isCorrect: boolean,
      xpGain = 15,
      mistakeInfo?: Omit<MistakeRecord, 'id' | 'timestamp'>
    ) => {
      setProgress((p) => {
        const nextStreak = isCorrect ? p.streak + 1 : 0;
        const prevMod = p.moduleStats[moduleId] || { answered: 0, correct: 0 };
        let nextMistakes = p.mistakes;
        if (!isCorrect && mistakeInfo) {
          const exists = p.mistakes.some(
            (m) => m.question === mistakeInfo.question && !m.resolved
          );
          if (!exists) {
            nextMistakes = [
              {
                ...mistakeInfo,
                id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                timestamp: Date.now(),
                resolved: false,
              },
              ...p.mistakes,
            ].slice(0, 40);
          }
        }
        return {
          ...p,
          xp: p.xp + (isCorrect ? xpGain : 3),
          streak: nextStreak,
          bestStreak: Math.max(p.bestStreak, nextStreak),
          totalAnswered: p.totalAnswered + 1,
          totalCorrect: p.totalCorrect + (isCorrect ? 1 : 0),
          moduleStats: {
            ...p.moduleStats,
            [moduleId]: {
              answered: prevMod.answered + 1,
              correct: prevMod.correct + (isCorrect ? 1 : 0),
            },
          },
          mistakes: nextMistakes,
        };
      });
    },
    []
  );

  const rateFlashcard = useCallback((cardId: string, box: 1 | 2 | 3 | 4) => {
    setProgress((p) => {
      const prev = p.flashcards[cardId];
      const xpBonus = box >= 3 ? 10 : 4;
      return {
        ...p,
        xp: p.xp + xpBonus,
        flashcards: {
          ...p.flashcards,
          [cardId]: {
            box,
            reviews: (prev?.reviews || 0) + 1,
            lastReviewed: Date.now(),
          },
        },
      };
    });
  }, []);

  const markExerciseDone = useCallback((exId: string) => {
    setProgress((p) => {
      if (p.completedExercises.includes(exId)) return p;
      return {
        ...p,
        xp: p.xp + 35,
        completedExercises: [...p.completedExercises, exId],
      };
    });
  }, []);

  const markRiscvDone = useCallback((challengeId: string) => {
    setProgress((p) => {
      if (p.completedRiscv.includes(challengeId)) return p;
      return {
        ...p,
        xp: p.xp + 40,
        completedRiscv: [...p.completedRiscv, challengeId],
      };
    });
  }, []);

  const updateBestSpeedTf = useCallback((score: number) => {
    setProgress((p) => ({
      ...p,
      xp: p.xp + Math.min(80, score * 3),
      bestSpeedTfScore: Math.max(p.bestSpeedTfScore, score),
    }));
  }, []);

  const updateBestMatchTime = useCallback((deckId: string, seconds: number) => {
    setProgress((p) => {
      const prev = p.bestMatchTimes[deckId];
      const best = prev ? Math.min(prev, seconds) : seconds;
      return {
        ...p,
        xp: p.xp + 30,
        bestMatchTimes: { ...p.bestMatchTimes, [deckId]: best },
      };
    });
  }, []);

  const resolveMistake = useCallback((mistakeId: string) => {
    setProgress((p) => ({
      ...p,
      xp: p.xp + 10,
      mistakes: p.mistakes.filter((m) => m.id !== mistakeId),
    }));
  }, []);

  const recordExamResult = useCallback((entry: ExamHistoryEntry) => {
    setProgress((p) => ({
      ...p,
      xp: p.xp + entry.score * 10,
      examHistory: [entry, ...p.examHistory].slice(0, 10),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((p) => ({ ...INITIAL_PROGRESS, darkMode: p.darkMode }));
  }, []);

  const getModuleMastery = useCallback(
    (moduleId: ModuleId): number => {
      const stats = progress.moduleStats[moduleId];
      const quizAcc = stats && stats.answered > 0 ? stats.correct / stats.answered : 0;
      const quizCoverage = stats ? Math.min(1, stats.answered / 8) : 0;

      const modCards = FLASHCARDS.filter((c) => c.moduleId === moduleId);
      const cardScore =
        modCards.length > 0
          ? modCards.reduce((sum, c) => {
              const st = progress.flashcards[c.id];
              if (!st) return sum;
              return sum + (st.box === 4 ? 1 : st.box === 3 ? 0.75 : st.box === 2 ? 0.4 : 0.15);
            }, 0) / modCards.length
          : 0;

      const combined = quizAcc * quizCoverage * 0.55 + cardScore * 0.45;
      return Math.round(combined * 100);
    },
    [progress.flashcards, progress.moduleStats]
  );

  const overallReadiness = Math.round(
    (['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] as ModuleId[]).reduce(
      (sum, id) => sum + getModuleMastery(id),
      0
    ) / 7
  );

  return {
    progress,
    overallReadiness,
    getModuleMastery,
    toggleDarkMode,
    recordAnswer,
    rateFlashcard,
    markExerciseDone,
    markRiscvDone,
    updateBestSpeedTf,
    updateBestMatchTime,
    resolveMistake,
    recordExamResult,
    resetProgress,
  };
}
