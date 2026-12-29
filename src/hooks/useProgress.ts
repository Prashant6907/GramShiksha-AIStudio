import { useCallback, useEffect, useState } from 'react';
import { Language, StudentProgress } from '../types';
import { LESSONS, STARTER_PACK_IDS } from '../data/curriculum';

const STORAGE_KEY = 'grampath_student_progress_v1';
const OFFLINE_CACHE_KEY = 'grampath_offline_lessons_v1';

const todayKey = () => new Date().toISOString().slice(0, 10);

const defaultProgress: StudentProgress = {
  completedLessonIds: [],
  savedOfflineIds: [],
  quizResults: {},
  language: 'en',
  dataSaver: false,
  studyDates: [todayKey()],
};

function loadInitialProgress(): StudentProgress {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      savedOfflineIds: Array.isArray(parsed.savedOfflineIds) ? parsed.savedOfflineIds : [],
      quizResults: parsed.quizResults && typeof parsed.quizResults === 'object' ? parsed.quizResults : {},
      language: parsed.language === 'hi' ? 'hi' : 'en',
      dataSaver: Boolean(parsed.dataSaver),
      studyDates: Array.isArray(parsed.studyDates) && parsed.studyDates.length > 0 ? parsed.studyDates : [todayKey()],
    };
  } catch {
    return defaultProgress;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<StudentProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      const savedLessons = LESSONS.filter((l) => progress.savedOfflineIds.includes(l.id));
      window.localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(savedLessons));
    } catch {
      // Storage quota full or disabled; keep working in memory
    }
  }, [progress]);

  const recordStudyDay = (dates: string[]) => {
    const today = todayKey();
    return dates.includes(today) ? dates : [...dates, today].slice(-30);
  };

  const setLanguage = useCallback((language: Language) => {
    setProgress((prev) => ({ ...prev, language }));
  }, []);

  const toggleDataSaver = useCallback(() => {
    setProgress((prev) => ({ ...prev, dataSaver: !prev.dataSaver }));
  }, []);

  const toggleComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
        studyDates: recordStudyDay(prev.studyDates),
      };
    });
  }, []);

  const toggleOfflineSave = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.savedOfflineIds.includes(lessonId);
      return {
        ...prev,
        savedOfflineIds: exists
          ? prev.savedOfflineIds.filter((id) => id !== lessonId)
          : [...prev.savedOfflineIds, lessonId],
      };
    });
  }, []);

  const saveStarterPack = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      savedOfflineIds: Array.from(new Set([...prev.savedOfflineIds, ...STARTER_PACK_IDS])),
      studyDates: recordStudyDay(prev.studyDates),
    }));
  }, []);

  const saveAllLessons = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      savedOfflineIds: LESSONS.map((l) => l.id),
      studyDates: recordStudyDay(prev.studyDates),
    }));
  }, []);

  const clearOfflineLessons = useCallback(() => {
    setProgress((prev) => ({ ...prev, savedOfflineIds: [] }));
  }, []);

  const saveQuizResult = useCallback((lessonId: string, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.quizResults[lessonId];
      const shouldReplace = !existing || score / total >= existing.score / existing.total;
      return {
        ...prev,
        quizResults: shouldReplace
          ? {
              ...prev.quizResults,
              [lessonId]: {
                lessonId,
                score,
                total,
                completedAt: new Date().toISOString(),
              },
            }
          : prev.quizResults,
        completedLessonIds:
          score / total >= 0.5 && !prev.completedLessonIds.includes(lessonId)
            ? [...prev.completedLessonIds, lessonId]
            : prev.completedLessonIds,
        studyDates: recordStudyDay(prev.studyDates),
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress({
      completedLessonIds: [],
      savedOfflineIds: [],
      quizResults: {},
      language: progress.language,
      dataSaver: progress.dataSaver,
      studyDates: [todayKey()],
    });
  }, [progress.language, progress.dataSaver]);

  const savedStorageKB = LESSONS.filter((l) => progress.savedOfflineIds.includes(l.id)).reduce(
    (sum, l) => sum + l.sizeKB,
    0
  );

  return {
    progress,
    savedStorageKB,
    setLanguage,
    toggleDataSaver,
    toggleComplete,
    toggleOfflineSave,
    saveStarterPack,
    saveAllLessons,
    clearOfflineLessons,
    saveQuizResult,
    resetAllProgress,
  };
}
