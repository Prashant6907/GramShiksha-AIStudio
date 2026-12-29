import { ArrowRight, Check, Download, Globe, WifiOff } from 'lucide-react';
import { Language } from '../types';
import { UI_COPY } from '../data/translations';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  language: Language;
  dataSaver: boolean;
  starterSaved: boolean;
  savedCount: number;
  completedCount: number;
  onBrowseLessons: () => void;
  onSaveStarterPack: () => void;
  onToggleLanguage: (lang: Language) => void;
  onToggleDataSaver: () => void;
}

export function HeroSection({
  language,
  dataSaver,
  starterSaved,
  savedCount,
  completedCount,
  onBrowseLessons,
  onSaveStarterPack,
  onToggleLanguage,
  onToggleDataSaver,
}: HeroSectionProps) {
  const copy = UI_COPY[language].hero;

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Clean workspace utility bar placed below header, keeping top bar minimal */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-100">
          <p className="text-sm text-slate-600">{copy.kicker}</p>
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Choose language"
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('hi')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'hi'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleDataSaver}
              aria-pressed={dataSaver}
              className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                dataSaver
                  ? 'bg-amber-50 text-amber-900 border-amber-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              {dataSaver ? copy.dataSaverOn : copy.dataSaverOff}
            </button>
          </div>
        </div>

        {/* Balanced 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] max-w-xl">
              {copy.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {copy.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseLessons}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onSaveStarterPack}
                className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  starterSaved
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {starterSaved ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4" aria-hidden="true" />
                )}
                {starterSaved ? copy.starterSaved : copy.secondaryCta}
              </button>
            </div>

            {(savedCount > 0 || completedCount > 0) && (
              <p className="mt-5 text-sm text-slate-600 tabular-nums">
                {language === 'hi'
                  ? `इस डिवाइस पर: ${savedCount} सहेजे गए पाठ · ${completedCount} पूर्ण`
                  : `On this device: ${savedCount} saved offline · ${completedCount} completed`}
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SmartImage
                src="/src/assets/images/hero_rural_study_1798524441614.jpg"
                alt="Rural students studying together with notebooks and a tablet by a sunlit village classroom window"
                label="GramPath Classroom"
                dataSaver={dataSaver}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {copy.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm text-slate-600">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
