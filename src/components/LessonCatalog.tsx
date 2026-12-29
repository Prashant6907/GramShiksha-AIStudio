import { useMemo, useState } from 'react';
import { BookOpen, Check, Download, Search } from 'lucide-react';
import { GradeBand, Language, Lesson, SubjectId } from '../types';
import { LESSONS } from '../data/curriculum';
import { SUBJECT_LABELS, UI_COPY } from '../data/translations';
import { SmartImage } from './SmartImage';

interface LessonCatalogProps {
  language: Language;
  dataSaver: boolean;
  completedLessonIds: string[];
  savedOfflineIds: string[];
  onOpenLesson: (lesson: Lesson) => void;
  onToggleOffline: (lessonId: string) => void;
}

const SUBJECTS: SubjectId[] = ['math', 'science', 'agriculture', 'digital', 'english'];
const GRADES: GradeBand[] = ['6-8', '9-10', '11-12'];

export function LessonCatalog({
  language,
  dataSaver,
  completedLessonIds,
  savedOfflineIds,
  onOpenLesson,
  onToggleOffline,
}: LessonCatalogProps) {
  const copy = UI_COPY[language].catalog;
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [selectedGrade, setSelectedGrade] = useState<GradeBand | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LESSONS.filter((lesson) => {
      if (selectedSubject !== 'all' && lesson.subject !== selectedSubject) return false;
      if (selectedGrade !== 'all' && lesson.grade !== selectedGrade) return false;
      if (!q) return true;
      return (
        lesson.title.en.toLowerCase().includes(q) ||
        lesson.title.hi.toLowerCase().includes(q) ||
        lesson.summary.en.toLowerCase().includes(q) ||
        lesson.summary.hi.toLowerCase().includes(q) ||
        SUBJECT_LABELS[lesson.subject].en.toLowerCase().includes(q)
      );
    });
  }, [selectedSubject, selectedGrade, query]);

  const resetFilters = () => {
    setSelectedSubject('all');
    setSelectedGrade('all');
    setQuery('');
  };

  return (
    <section id="lessons" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {copy.heading}
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">{copy.subheading}</p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-4 pb-6 border-b border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setSelectedSubject('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSubject === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {copy.allSubjects}
            </button>
            {SUBJECTS.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => setSelectedSubject(subj)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {SUBJECT_LABELS[subj][language]}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-emerald-700"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">
            {language === 'hi' ? 'कक्षा:' : 'Level:'}
          </span>
          <button
            type="button"
            onClick={() => setSelectedGrade('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedGrade === 'all'
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {copy.allGrades}
          </button>
          {GRADES.map((grade) => (
            <button
              key={grade}
              type="button"
              onClick={() => setSelectedGrade(grade)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                selectedGrade === grade
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {language === 'hi' ? `कक्षा ${grade}` : `Grades ${grade}`}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base text-slate-600">{copy.noResults}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-4 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            {copy.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => {
            const isCompleted = completedLessonIds.includes(lesson.id);
            const isSaved = savedOfflineIds.includes(lesson.id);
            return (
              <article
                key={lesson.id}
                className="flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-colors hover:border-slate-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 shrink-0">
                  <SmartImage
                    src={lesson.image}
                    alt={`${SUBJECT_LABELS[lesson.subject].en} lesson visual`}
                    label={SUBJECT_LABELS[lesson.subject][language]}
                    dataSaver={dataSaver}
                  />
                </div>

                <div className="flex flex-col flex-1 p-5">
                  {/* Unboxed quiet metadata row (zero pills!) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                    <span className="font-medium text-emerald-800">
                      {SUBJECT_LABELS[lesson.subject][language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{language === 'hi' ? `कक्षा ${lesson.grade}` : `Grades ${lesson.grade}`}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.durationMin} min</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{lesson.sizeKB} KB</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-900 leading-snug">
                    {lesson.title[language]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {lesson.summary[language]}
                  </p>

                  {isCompleted && (
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      {copy.completed}
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      {copy.readLesson}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleOffline(lesson.id)}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSaved
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {isSaved ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {isSaved ? copy.savedOffline : copy.saveOffline}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
