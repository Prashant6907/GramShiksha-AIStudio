import { useMemo, useState } from 'react';
import { Calendar, MapPin, Search, User } from 'lucide-react';
import { Language, StudyCenter } from '../types';
import { STUDY_CENTERS } from '../data/centers';
import { UI_COPY } from '../data/translations';

interface StudyCentersProps {
  language: Language;
}

type ServiceFilter = 'all' | StudyCenter['services'][number];

export function StudyCenters({ language }: StudyCentersProps) {
  const copy = UI_COPY[language].centers;
  const [query, setQuery] = useState('');
  const [service, setService] = useState<ServiceFilter>('all');

  const serviceLabels: Record<StudyCenter['services'][number], string> = {
    solar: copy.solar,
    'offline-hub': copy.hub,
    mentor: copy.mentor,
    library: copy.library,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STUDY_CENTERS.filter((center) => {
      if (service !== 'all' && !center.services.includes(service)) return false;
      if (!q) return true;
      return (
        center.name.toLowerCase().includes(q) ||
        center.village.toLowerCase().includes(q) ||
        center.district.toLowerCase().includes(q) ||
        center.state.toLowerCase().includes(q)
      );
    });
  }, [query, service]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {copy.heading}
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">{copy.subheading}</p>
      </div>

      <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(['all', 'solar', 'offline-hub', 'mentor', 'library'] as ServiceFilter[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setService(key)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                service === key
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {key === 'all' ? copy.allServices : serviceLabels[key]}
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

      {filtered.length === 0 ? (
        <div className="py-12 text-center text-slate-600">{copy.empty}</div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((center) => (
            <article
              key={center.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>
                    {center.village}, {center.district} · {center.state}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                  {center.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{center.schedule[language]}</p>

                <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                  {center.services.map((s) => serviceLabels[s]).join(' · ')}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-slate-800">{copy.nextSession}:</strong>{' '}
                    {center.nextSession[language]}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>
                    {copy.coordinator}: {center.coordinator}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
