import { useState } from 'react';
import { AppSection, Language } from '../types';
import { UI_COPY } from '../data/translations';

interface FooterProps {
  language: Language;
  onNavigate: (section: AppSection) => void;
  onToggleLanguage: (lang: Language) => void;
  onResetProgress: () => void;
}

export function Footer({
  language,
  onNavigate,
  onToggleLanguage,
  onResetProgress,
}: FooterProps) {
  const copy = UI_COPY[language];
  const [confirmReset, setConfirmReset] = useState(false);

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    onResetProgress();
    setConfirmReset(false);
  };

  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-100">
          <div className="md:col-span-5">
            <div className="font-display text-lg font-bold text-slate-900">GramPath</div>
            <p className="mt-2 text-sm text-slate-600 max-w-sm leading-relaxed">
              {copy.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600 content-start">
            {(['home', 'lessons', 'practice', 'offline', 'centers'] as AppSection[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="hover:text-slate-900 transition-colors cursor-pointer"
              >
                {copy.nav[id]}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-3">
            <div className="flex items-center gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`cursor-pointer ${
                  language === 'en' ? 'text-emerald-800 underline underline-offset-4' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                English
              </button>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <button
                type="button"
                onClick={() => onToggleLanguage('hi')}
                className={`cursor-pointer ${
                  language === 'hi' ? 'text-emerald-800 underline underline-offset-4' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
            >
              {confirmReset ? copy.footer.resetConfirm : copy.footer.resetProgress}
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>© 2026 {copy.footer.copyright}</span>
          <span>{copy.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
