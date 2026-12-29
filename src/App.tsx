import { useState } from 'react';
import { AppSection, Lesson } from './types';
import { STARTER_PACK_IDS } from './data/curriculum';
import { useProgress } from './hooks/useProgress';
import { Header } from './components/Header';
import { OfflineBanner } from './components/OfflineBanner';
import { HeroSection } from './components/HeroSection';
import { LessonCatalog } from './components/LessonCatalog';
import { LessonReader } from './components/LessonReader';
import { QuizPractice } from './components/QuizPractice';
import { OfflineLibrary } from './components/OfflineLibrary';
import { StudyCenters } from './components/StudyCenters';
import { Footer } from './components/Footer';

export default function App() {
  const {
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
  } = useProgress();

  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [quizLessonId, setQuizLessonId] = useState<string | null>(null);

  const starterSaved = STARTER_PACK_IDS.every((id) => progress.savedOfflineIds.includes(id));

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: AppSection) => {
    setSelectedLesson(null);
    if (section !== 'practice') {
      setQuizLessonId(null);
    }
    setActiveSection(section);
    scrollTop();
  };

  const handleOpenLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setActiveSection('lessons');
    scrollTop();
  };

  const handleStartQuiz = (lesson: Lesson) => {
    setSelectedLesson(null);
    setQuizLessonId(lesson.id);
    setActiveSection('practice');
    scrollTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeSection={activeSection}
        language={progress.language}
        onNavigate={handleNavigate}
      />

      <OfflineBanner language={progress.language} />

      <main className="flex-1">
        {selectedLesson ? (
          <LessonReader
            lesson={selectedLesson}
            language={progress.language}
            dataSaver={progress.dataSaver}
            isCompleted={progress.completedLessonIds.includes(selectedLesson.id)}
            isSavedOffline={progress.savedOfflineIds.includes(selectedLesson.id)}
            onBack={() => setSelectedLesson(null)}
            onToggleComplete={toggleComplete}
            onToggleOffline={toggleOfflineSave}
            onStartQuiz={handleStartQuiz}
          />
        ) : (
          <>
            {activeSection === 'home' && (
              <>
                <HeroSection
                  language={progress.language}
                  dataSaver={progress.dataSaver}
                  starterSaved={starterSaved}
                  savedCount={progress.savedOfflineIds.length}
                  completedCount={progress.completedLessonIds.length}
                  onBrowseLessons={() => handleNavigate('lessons')}
                  onSaveStarterPack={saveStarterPack}
                  onToggleLanguage={setLanguage}
                  onToggleDataSaver={toggleDataSaver}
                />
                <LessonCatalog
                  language={progress.language}
                  dataSaver={progress.dataSaver}
                  completedLessonIds={progress.completedLessonIds}
                  savedOfflineIds={progress.savedOfflineIds}
                  onOpenLesson={handleOpenLesson}
                  onToggleOffline={toggleOfflineSave}
                />
              </>
            )}

            {activeSection === 'lessons' && (
              <LessonCatalog
                language={progress.language}
                dataSaver={progress.dataSaver}
                completedLessonIds={progress.completedLessonIds}
                savedOfflineIds={progress.savedOfflineIds}
                onOpenLesson={handleOpenLesson}
                onToggleOffline={toggleOfflineSave}
              />
            )}

            {activeSection === 'practice' && (
              <QuizPractice
                key={quizLessonId ?? 'list'}
                language={progress.language}
                initialLessonId={quizLessonId}
                quizResults={progress.quizResults}
                onSaveResult={saveQuizResult}
                onClearInitial={() => setQuizLessonId(null)}
              />
            )}

            {activeSection === 'offline' && (
              <OfflineLibrary
                language={progress.language}
                dataSaver={progress.dataSaver}
                savedOfflineIds={progress.savedOfflineIds}
                completedLessonIds={progress.completedLessonIds}
                studyDaysCount={progress.studyDates.length}
                savedStorageKB={savedStorageKB}
                onSaveAll={saveAllLessons}
                onClearAll={clearOfflineLessons}
                onToggleDataSaver={toggleDataSaver}
                onToggleOffline={toggleOfflineSave}
                onOpenLesson={handleOpenLesson}
              />
            )}

            {activeSection === 'centers' && (
              <StudyCenters language={progress.language} />
            )}
          </>
        )}
      </main>

      <Footer
        language={progress.language}
        onNavigate={handleNavigate}
        onToggleLanguage={setLanguage}
        onResetProgress={resetAllProgress}
      />
    </div>
  );
}
