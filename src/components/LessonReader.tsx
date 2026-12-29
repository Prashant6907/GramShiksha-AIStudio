import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  HelpCircle,
  Printer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, Lesson } from '../types';
import { SUBJECT_LABELS, UI_COPY } from '../data/translations';
import { InteractiveSimulations } from './InteractiveSimulations';
import { SmartImage } from './SmartImage';

interface LessonReaderProps {
  lesson: Lesson;
  language: Language;
  dataSaver: boolean;
  isCompleted: boolean;
  isSavedOffline: boolean;
  onBack: () => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleOffline: (lessonId: string) => void;
  onStartQuiz: (lesson: Lesson) => void;
}

export function LessonReader({
  lesson,
  language,
  dataSaver,
  isCompleted,
  isSavedOffline,
  onBack,
  onToggleComplete,
  onToggleOffline,
  onStartQuiz,
}: LessonReaderProps) {
  const copy = UI_COPY[language].reader;
  const [speaking, setSpeaking] = useState(false);
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [lesson.id, language, speechSupported]);

  const handleToggleSpeech = () => {
    if (!speechSupported) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const fullText = [
      lesson.title[language],
      lesson.objective[language],
      ...lesson.steps.map(
        (s) => `${s.heading[language]}. ${s.body[language]} ${s.example ? s.example[language] : ''}`
      ),
    ].join('. ');

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {copy.back}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!speechSupported}
            onClick={handleToggleSpeech}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            {speaking ? (
              <VolumeX className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            )}
            {!speechSupported ? copy.audioUnsupported : speaking ? copy.stopAudio : copy.listen}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.printSheet}
          </button>
        </div>
      </div>

      <article className="mt-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="h-56 sm:h-72 w-full bg-slate-100 border-b border-slate-200">
          <SmartImage
            src={lesson.image}
            alt={lesson.title.en}
            label={SUBJECT_LABELS[lesson.subject][language]}
            dataSaver={dataSaver}
          />
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-emerald-800">
              {SUBJECT_LABELS[lesson.subject][language]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{language === 'hi' ? `कक्षा ${lesson.grade}` : `Grades ${lesson.grade}`}</span>
            <span aria-hidden="true">·</span>
            <span>{lesson.durationMin} min</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{lesson.sizeKB} KB</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {lesson.title[language]}
          </h1>

          <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="text-xs font-semibold text-emerald-900">{copy.objective}</div>
            <p className="mt-1 text-sm text-emerald-950 leading-relaxed">
              {lesson.objective[language]}
            </p>
          </div>

          {/* Steps */}
          <div className="mt-10 space-y-10">
            {lesson.steps.map((step, index) => (
              <section key={index} className="pb-8 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                  {step.heading[language]}
                </h2>
                <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-[68ch]">
                  {step.body[language]}
                </p>

                {step.example && (
                  <div className="mt-5 p-4 bg-slate-50 border border-slate-200 rounded-lg">
                    <div className="text-xs font-semibold text-slate-500">{copy.exampleLabel}</div>
                    <p className="mt-1 font-mono text-sm text-slate-900 leading-relaxed">
                      {step.example[language]}
                    </p>
                  </div>
                )}

                {step.keyTerm && (
                  <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-slate-700">
                    <span className="text-xs font-semibold text-slate-500">
                      {copy.keyTermLabel}:
                    </span>
                    <span className="font-mono font-semibold text-emerald-800">
                      {step.keyTerm.en} / {step.keyTerm.hi}
                    </span>
                    <span aria-hidden="true">—</span>
                    <span>{step.keyTerm.meaning[language]}</span>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Interactive Lab */}
          {lesson.interactiveWidget && (
            <div className="mt-10 pt-8 border-t border-slate-200 no-print">
              <h2 className="font-display text-xl font-semibold text-slate-900 mb-4">
                {copy.interactiveTitle}
              </h2>
              <InteractiveSimulations type={lesson.interactiveWidget} language={language} />
            </div>
          )}

          {/* Action bar */}
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 no-print">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleComplete(lesson.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                {isCompleted ? copy.markedComplete : copy.markComplete}
              </button>

              <button
                type="button"
                onClick={() => onToggleOffline(lesson.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isSavedOffline
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isSavedOffline ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4" aria-hidden="true" />
                )}
                {isSavedOffline ? copy.savedOffline : copy.saveOffline}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onStartQuiz(lesson)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              {copy.takeQuiz}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
