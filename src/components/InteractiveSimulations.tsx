import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { InteractiveWidgetType, Language } from '../types';

interface InteractiveSimulationsProps {
  type: InteractiveWidgetType;
  language: Language;
}

export function InteractiveSimulations({ type, language }: InteractiveSimulationsProps) {
  if (type === 'ratio-field') return <RatioFieldLab language={language} />;
  if (type === 'soil-ph') return <SoilPhLab language={language} />;
  return <CropInterestLab language={language} />;
}

function RatioFieldLab({ language }: { language: Language }) {
  const [lengthM, setLengthM] = useState(20);
  const [widthM, setWidthM] = useState(12);
  const [seedPer100, setSeedPer100] = useState(2);

  const area = lengthM * widthM;
  const seedKg = (area / 100) * seedPer100;
  const compostBuckets = Math.max(1, Math.round(area / 60));
  const soilBuckets = compostBuckets * 4;

  const reset = () => {
    setLengthM(20);
    setWidthM(12);
    setSeedPer100(2);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      {/* Visual Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-slate-900">
            {language === 'hi' ? 'खेत का अनुपात चित्र' : 'Scaled Field Plot'}
          </span>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {lengthM}m × {widthM}m = {area} m²
          </span>
        </div>

        <div className="my-6 flex items-center justify-center min-h-[180px]">
          <div
            style={{
              width: `${Math.max(28, (lengthM / 40) * 100)}%`,
              height: `${Math.max(54, (widthM / 25) * 150)}px`,
            }}
            className="bg-emerald-50 border-2 border-emerald-700 rounded-md flex flex-col items-center justify-center text-center p-2 transition-transform duration-150"
          >
            <span className="font-display text-lg font-bold text-emerald-900 tabular-nums">
              {area} m²
            </span>
            <span className="text-xs text-emerald-800 tabular-nums">
              {seedKg.toFixed(1)} kg {language === 'hi' ? 'बीज' : 'seed'}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-slate-500">
              {language === 'hi' ? 'कुल बीज आवश्यक' : 'Total seed needed'}
            </div>
            <div className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
              {seedKg.toFixed(2)} kg
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">
              {language === 'hi' ? 'खाद : मिट्टी (1 : 4 अनुपात)' : 'Compost : Soil (1 : 4 ratio)'}
            </div>
            <div className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
              {compostBuckets} : {soilBuckets} {language === 'hi' ? 'बाल्टी' : 'buckets'}
            </div>
          </div>
        </div>
      </div>

      {/* Control Deck */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <label className="block">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>{language === 'hi' ? 'लंबाई (मीटर)' : 'Plot Length'}</span>
              <span className="font-mono tabular-nums">{lengthM} m</span>
            </div>
            <input
              type="range"
              min={8}
              max={40}
              value={lengthM}
              onChange={(e) => setLengthM(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>{language === 'hi' ? 'चौड़ाई (मीटर)' : 'Plot Width'}</span>
              <span className="font-mono tabular-nums">{widthM} m</span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              value={widthM}
              onChange={(e) => setWidthM(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>{language === 'hi' ? 'प्रति 100 m² बीज' : 'Seed per 100 m²'}</span>
              <span className="font-mono tabular-nums">{seedPer100} kg</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={seedPer100}
              onChange={(e) => setSeedPer100(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          {language === 'hi' ? 'रीसेट करें' : 'Reset'}
        </button>
      </div>
    </div>
  );
}

function SoilPhLab({ language }: { language: Language }) {
  const [ph, setPh] = useState(6.5);

  const isOptimal = ph >= 6.0 && ph <= 7.2;
  const isAcidic = ph < 6.0;

  const statusLabel = isOptimal
    ? language === 'hi'
      ? 'उत्तम — पोषक तत्व आसानी से मिलते हैं'
      : 'OPTIMAL — Balanced nutrient absorption'
    : isAcidic
      ? language === 'hi'
        ? 'अधिक अम्लीय — जड़ें पोषण कम ले पाती हैं'
        : 'ACIDIC — Calcium & phosphorus lock up'
      : language === 'hi'
        ? 'अधिक क्षारीय — आयरन की कमी हो सकती है'
        : 'ALKALINE — Iron uptake drops noticeably';

  const tip = isOptimal
    ? language === 'hi'
      ? 'अधिकांश अनाज और सब्ज़ियाँ 6.0–7.2 pH में सबसे अच्छी बढ़ती हैं।'
      : 'Most grains and vegetables absorb minerals efficiently between pH 6.0 and 7.2.'
    : isAcidic
      ? language === 'hi'
        ? 'खेत में हल्का चूना और जैविक खाद मिलाने से pH संतुलित हो सकता है।'
        : 'Adding agricultural lime and compost gradually raises overly acidic soil toward neutral.'
      : language === 'hi'
        ? 'गोबर खाद और जैविक मल्च मिट्टी के क्षारीय प्रभाव को कम करने में मदद करते हैं।'
        : 'Organic compost and leaf mulch help soften high-pH alkaline soil over a season.';

  const uptakePct = isOptimal ? 95 : Math.max(35, Math.round(95 - Math.abs(ph - 6.6) * 24));
  const markerPct = ((ph - 4.0) / 5.0) * 100;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          {isOptimal ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-amber-700" aria-hidden="true" />
          )}
          <span className={isOptimal ? 'text-emerald-900' : 'text-amber-900'}>{statusLabel}</span>
        </div>
        <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
          pH Level: {ph.toFixed(1)}
        </span>
      </div>

      {/* pH Scale Bar */}
      <div>
        <div className="relative h-6 rounded-md overflow-hidden border border-slate-300 bg-gradient-to-r from-red-500 via-emerald-500 to-sky-600">
          <div
            style={{ left: `calc(${markerPct}% - 2px)` }}
            className="absolute top-0 bottom-0 w-1 bg-slate-900"
          />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-xs text-slate-500 tabular-nums">
          <span>4.0 Acidic</span>
          <span>6.5 Ideal</span>
          <span>9.0 Alkaline</span>
        </div>
      </div>

      <label className="block">
        <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
          <span>{language === 'hi' ? 'मिट्टी का pH बदलें' : 'Adjust Soil pH'}</span>
          <span className="font-mono tabular-nums">{ph.toFixed(1)} pH</span>
        </div>
        <input
          type="range"
          min={4.0}
          max={9.0}
          step={0.1}
          value={ph}
          onChange={(e) => setPh(Number(e.target.value))}
          className="w-full accent-emerald-700 cursor-pointer"
        />
      </label>

      <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-sm text-slate-700">
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{tip}</span>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-xs text-slate-500">
            {language === 'hi' ? 'अनुमानित पोषण अवशोषण' : 'Est. mineral uptake'}
          </div>
          <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
            {uptakePct}%
          </div>
        </div>
      </div>
    </div>
  );
}

function CropInterestLab({ language }: { language: Language }) {
  const [principal, setPrincipal] = useState(10000);
  const [annualRate, setAnnualRate] = useState(9);
  const [years, setYears] = useState(2);

  const simpleInterest = (principal * annualRate * years) / 100;
  const simpleTotal = principal + simpleInterest;
  const compoundTotal = principal * Math.pow(1 + annualRate / 100, years);
  const compoundInterest = compoundTotal - principal;
  const difference = compoundTotal - simpleTotal;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="lg:col-span-5 space-y-4">
        <label className="block">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <span>{language === 'hi' ? 'मूल राशि (₹)' : 'Loan Amount'}</span>
            <span className="font-mono tabular-nums">₹{principal.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range"
            min={2000}
            max={50000}
            step={1000}
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full accent-emerald-700 cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <span>{language === 'hi' ? 'वार्षिक ब्याज दर (%)' : 'Annual Interest Rate'}</span>
            <span className="font-mono tabular-nums">{annualRate}% / yr</span>
          </div>
          <input
            type="range"
            min={4}
            max={30}
            step={1}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value))}
            className="w-full accent-emerald-700 cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <span>{language === 'hi' ? 'अवधि (वर्ष)' : 'Duration'}</span>
            <span className="font-mono tabular-nums">
              {years} {language === 'hi' ? 'वर्ष' : years === 1 ? 'year' : 'years'}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full accent-emerald-700 cursor-pointer"
          />
        </label>
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500">
            {language === 'hi' ? 'साधारण ब्याज (कुल देय)' : 'Simple Interest (Total)'}
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            ₹{Math.round(simpleTotal).toLocaleString('en-IN')}
          </div>
          <div className="mt-1 font-mono text-xs text-slate-600 tabular-nums">
            {language === 'hi' ? 'ब्याज:' : 'Interest:'} ₹{Math.round(simpleInterest).toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500">
            {language === 'hi' ? 'चक्रवृद्धि ब्याज (कुल देय)' : 'Compound Interest (Total)'}
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            ₹{Math.round(compoundTotal).toLocaleString('en-IN')}
          </div>
          <div className="mt-1 font-mono text-xs text-slate-600 tabular-nums">
            {language === 'hi' ? 'ब्याज:' : 'Interest:'} ₹{Math.round(compoundInterest).toLocaleString('en-IN')}
          </div>
        </div>

        <div className="sm:col-span-2 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm text-emerald-950">
          <span className="font-semibold">
            {language === 'hi' ? 'अंतर:' : 'Difference:'}{' '}
          </span>
          <span className="font-mono tabular-nums font-semibold">
            ₹{Math.round(difference).toLocaleString('en-IN')}
          </span>{' '}
          {language === 'hi'
            ? 'अधिक चुकाना पड़ता है चक्रवृद्धि ब्याज में। हमेशा मासिक की जगह वार्षिक दर पूछें।'
            : 'extra under yearly compounding. Always compare loans by annual percentage rate.'}
        </div>
      </div>
    </div>
  );
}
