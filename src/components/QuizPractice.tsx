import { useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { Language, Lesson, QuizResult } from '../types';
import { LESSONS } from '../data/curriculum';
import { SUBJECT_LABELS, UI_COPY } from '../data/translations';

interface QuizPracticeProps {
  language: Language;
  initialLessonId?: string | null;
  quizResults: Record<string, QuizResult>;
  onSaveResult: (lessonId: string, score: number, total: number) => void;
  onClearInitial: () => void;
}

export function QuizPractice({
  language,
  initialLessonId,
  quizResults,
  onSaveResult,
  onClearInitial,
}: QuizPracticeProps) {
  const copy = UI_COPY[language].practice;
  const [activeLessonId, setActiveLessonId] = useState<string | null>(initialLessonId || null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeLesson: Lesson | undefined = LESSONS.find((l) => l.id === activeLessonId);

  const startQuiz = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setQuestionIndex(0);
    setSelectedOption(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  };

  const exitToList = () => {
    setActiveLessonId(null);
    onClearInitial();
  };

  if (!activeLesson) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{copy.subheading}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LESSONS.map((lesson) => {
            const result = quizResults[lesson.id];
            return (
              <div
                key={lesson.id}
                className="flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-medium text-emerald-800">
                      {SUBJECT_LABELS[lesson.subject][language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lesson.quiz.length} {language === 'hi' ? 'प्रश्न' : lesson.quiz.length === 1 ? 'question' : 'questions'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                    {lesson.title[language]}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 tabular-nums">
                    {result
                      ? `${copy.bestScore}: ${result.score} / ${result.total}`
                      : copy.notAttempted}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startQuiz(lesson.id)}
                  className="mt-5 w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  {result ? copy.retakeQuiz : copy.startQuiz}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  const total = activeLesson.quiz.length;
  const current = activeLesson.quiz[questionIndex];

  const handleCheck = () => {
    if (selectedOption === null) return;
    setChecked(true);
    if (selectedOption === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 < total) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setChecked(false);
    } else {
      onSaveResult(activeLesson.id, score, total);
      setFinished(true);
    }
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
      <button
        type="button"
        onClick={exitToList}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        {copy.backToList}
      </button>

      <div className="mt-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
          <span className="font-semibold text-emerald-800">
            {SUBJECT_LABELS[activeLesson.subject][language]}
          </span>
          {!finished && (
            <span>
              {copy.questionOf} {questionIndex + 1} {copy.of} {total}
            </span>
          )}
        </div>

        <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
          {activeLesson.title[language]}
        </h2>

        {finished ? (
          <div className="mt-8 pt-6 border-t border-slate-200 text-center">
            <div className="font-display text-4xl font-bold text-emerald-800 tabular-nums">
              {score} / {total}
            </div>
            <p className="mt-2 text-base font-medium text-slate-800">{copy.scoreHeading}</p>
            <p className="mt-1 text-sm text-slate-600">
              {score === total
                ? language === 'hi'
                  ? 'बहुत बढ़िया! आपने सभी उत्तर सही दिए।'
                  : 'Strong work. Every question answered correctly.'
                : language === 'hi'
                  ? 'अच्छा प्रयास! व्याख्या दोहराकर फिर से हल कर सकते हैं।'
                  : 'Good effort. Review the lesson notes and try again anytime.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => startQuiz(activeLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                {copy.retakeQuiz}
              </button>
              <button
                type="button"
                onClick={exitToList}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                {copy.backToList}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6">
            {/* Simple progress bar */}
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                style={{ width: `${((questionIndex + 1) / total) * 100}%` }}
                className="h-full bg-emerald-700"
              />
            </div>

            <p className="mt-6 text-lg font-medium text-slate-900 leading-snug">
              {current.prompt[language]}
            </p>

            <div className="mt-5 space-y-3">
              {current.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRight = idx === current.correctIndex;
                let style = 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50';
                if (checked) {
                  if (isRight) {
                    style = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                  } else if (isSelected && !isRight) {
                    style = 'bg-red-50 border-red-500 text-red-950';
                  } else {
                    style = 'bg-white border-slate-200 text-slate-500';
                  }
                } else if (isSelected) {
                  style = 'bg-emerald-50 border-emerald-700 text-emerald-950';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={checked}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${style}`}
                  >
                    <span>{opt[language]}</span>
                    {checked && isRight && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    )}
                    {checked && isSelected && !isRight && (
                      <XCircle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {checked && (
              <div
                role="status"
                className={`mt-5 p-4 rounded-lg border text-sm ${
                  selectedOption === current.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="font-semibold">
                  {selectedOption === current.correctIndex ? copy.correct : copy.incorrect}
                </div>
                <p className="mt-1 leading-relaxed">{current.explanation[language]}</p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              {!checked ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleCheck}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {copy.checkAnswer}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  {questionIndex + 1 < total ? copy.nextQuestion : copy.finishQuiz}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
