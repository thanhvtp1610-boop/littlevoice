import { useState, type ReactNode } from 'react';
import { BookOpen } from 'lucide-react';

interface CozyImageProps {
  src: string;
  alt: string;
  caption?: ReactNode;
  credit?: ReactNode;
  className?: string;
  imgClassName?: string;
  fallbackTitle: string;
}

export function CozyImage({
  src,
  alt,
  caption,
  credit,
  className = '',
  imgClassName = '',
  fallbackTitle,
}: CozyImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-xl border border-white/80 ring-1 ring-[#E8D8C6]/75 bg-white/55 backdrop-blur-sm shadow-[0_8px_28px_rgba(92,64,45,0.05)]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover block ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full min-h-[180px] flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#FBF1DF] via-[#FCF8F2] to-[#FBECEF] text-center">
            <BookOpen className="w-7 h-7 text-[#9A6B4A]" aria-hidden="true" />
            <span className="font-display text-sm text-[#574538]">{fallbackTitle}</span>
          </div>
        )}
      </div>
      {(caption || credit) && (
        <figcaption className="mt-2.5 space-y-1">
          {caption && (
            <p className="text-xs italic text-[#6B6056] font-display">{caption}</p>
          )}
          {credit && (
            <p className="text-[11px] leading-relaxed text-[#7A6F64]">{credit}</p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
