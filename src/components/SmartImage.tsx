import { useState } from 'react';
import { BookOpen, WifiOff } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  label: string;
  dataSaver?: boolean;
  className?: string;
}

export function SmartImage({
  src,
  alt,
  label,
  dataSaver = false,
  className = 'w-full h-full object-cover',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (dataSaver || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-slate-100 border-b border-slate-200 flex flex-col items-center justify-center p-6 text-center gap-2"
      >
        {dataSaver ? (
          <WifiOff className="w-5 h-5 text-slate-400" aria-hidden="true" />
        ) : (
          <BookOpen className="w-5 h-5 text-emerald-700" aria-hidden="true" />
        )}
        <span className="font-display text-sm font-semibold text-slate-700">{label}</span>
        {dataSaver && (
          <span className="text-xs text-slate-500">Image paused to save mobile data</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
