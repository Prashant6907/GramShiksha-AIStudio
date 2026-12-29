import { BookOpen, Download, Printer, Trash2, Wifi, WifiOff } from 'lucide-react';
import { Language, Lesson } from '../types';
import { LESSONS } from '../data/curriculum';
import { SUBJECT_LABELS, UI_COPY } from '../data/translations';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { PWAInstallButton } from './PWAInstallButton';

interface OfflineLibraryProps {
  language: Language;
  dataSaver: boolean;
  savedOfflineIds: string[];
  completedLessonIds: string[];
  studyDaysCount: number;
  savedStorageKB: number;
  onSaveAll: () => void;
  onClearAll: () => void;
  onToggleDataSaver: () => void;
  onToggleOffline: (lessonId: string) => void;
  onOpenLesson: (lesson: Lesson) => void;
}

export function OfflineLibrary({
  language,
  dataSaver,
  savedOfflineIds,
  completedLessonIds,
  studyDaysCount,
  savedStorageKB,
  onSaveAll,
  onClearAll,
  onToggleDataSaver,
  onToggleOffline,
  onOpenLesson,
}: OfflineLibraryProps) {
  const copy = UI_COPY[language].offline;
  const isOnline = useOnlineStatus();
  const savedLessons = LESSONS.filter((l) => savedOfflineIds.includes(l.id));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {copy.heading}
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">{copy.subheading}</p>
      </div>

      {/* Real connection line + install action */}
      <div className="mt-8 bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
            {isOnline ? (
              <Wifi className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <WifiOff className="w-4 h-4 text-amber-700" aria-hidden="true" />
            )}
            <span>{isOnline ? copy.connectionOnline : copy.connectionOffline}</span>
          </div>
          <h3 className="font-display text-lg font-semibold text-slate-900">
            {copy.installTitle}
          </h3>
          <p className="text-sm text-slate-600 max-w-xl">{copy.installDesc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <PWAInstallButton language={language} />
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            {copy.printPack}
          </button>
        </div>
      </div>

      {/* Metrics row */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
            {savedOfflineIds.length} / {LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">{copy.savedCount}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums font-mono">
            {savedStorageKB} KB
          </div>
          <div className="mt-1 text-xs text-slate-600">{copy.storageUsed}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
            {completedLessonIds.length} / {LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">{copy.completedCount}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
            {studyDaysCount}
          </div>
          <div className="mt-1 text-xs text-slate-600">{copy.streakLabel}</div>
        </div>
      </div>

      {/* Data Saver Switch */}
      <div className="mt-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{copy.dataSaverLabel}</h3>
          <p className="mt-1 text-sm text-slate-600">{copy.dataSaverDesc}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={dataSaver}
          onClick={onToggleDataSaver}
          className={`inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            dataSaver
              ? 'bg-amber-50 text-amber-900 border-amber-300'
              : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
          }`}
        >
          {dataSaver
            ? language === 'hi'
              ? 'चालू (डेटा बचत सक्रिय)'
              : 'On (Saving data)'
            : language === 'hi'
              ? 'बंद (फ़ोटो दिखेंगी)'
              : 'Off (Full photos)'}
        </button>
      </div>

      {/* Saved pack list */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <h3 className="font-display text-xl font-semibold text-slate-900">
          {copy.savedCount} ({savedLessons.length})
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onSaveAll}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.saveAll}
          </button>
          {savedLessons.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              {copy.clearAll}
            </button>
          )}
        </div>
      </div>

      {savedLessons.length === 0 ? (
        <div className="py-12 text-center bg-white border border-slate-200 rounded-xl mt-6 px-4">
          <p className="text-sm text-slate-600 max-w-md mx-auto">{copy.emptySaved}</p>
        </div>
      ) : (
        <div className="mt-4 divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl">
          {savedLessons.map((lesson) => (
            <div
              key={lesson.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                  <span className="font-medium text-emerald-800">
                    {SUBJECT_LABELS[lesson.subject][language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lesson.durationMin} min</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{lesson.sizeKB} KB</span>
                </div>
                <div className="mt-1 font-display text-base font-semibold text-slate-900">
                  {lesson.title[language]}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenLesson(lesson)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {language === 'hi' ? 'खोलें' : 'Open'}
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${lesson.title.en} from offline storage`}
                  onClick={() => onToggleOffline(lesson.id)}
                  className="inline-flex items-center justify-center p-2 text-slate-500 border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
