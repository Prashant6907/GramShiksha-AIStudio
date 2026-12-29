import { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types';

interface PWAInstallButtonProps {
  language: Language;
}

export function PWAInstallButton({ language }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        {language === 'hi' ? 'ऐप इंस्टॉल करें' : 'Install App'}
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        {language === 'hi' ? 'होम स्क्रीन पर जोड़ें' : 'Install Guide'}
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl bg-white p-6 border border-slate-200 shadow-lg">
            <h3 id="install-guide-title" className="font-display text-lg font-semibold text-slate-900">
              {language === 'hi'
                ? 'GramPath को होम स्क्रीन पर जोड़ें'
                : 'Add GramPath to Your Home Screen'}
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {isIOS
                ? language === 'hi'
                  ? '1. Safari में नीचे दिए गए Share बटन पर टैप करें। 2. नीचे स्क्रॉल करें और "Add to Home Screen" चुनें।'
                  : '1. Tap the Share button in the Safari toolbar. 2. Scroll down and select "Add to Home Screen".'
                : language === 'hi'
                  ? 'अपने ब्राउज़र मेनू (⋮) को खोलें और "Install app" या "Add to Home screen" चुनें ताकि आप ऑफ़लाइन भी एक टैप में पढ़ाई खोल सकें।'
                  : 'Open your browser menu (⋮) and select "Install app" or "Add to Home screen" so you can open GramPath offline in one tap.'}
            </p>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {language === 'hi' ? 'बंद करें' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
