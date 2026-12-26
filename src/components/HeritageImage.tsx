import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface HeritageImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  scale?: number;
  fallbackTitle?: string;
}

export function HeritageImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = '50% 50%',
  scale = 1,
  fallbackTitle,
}: HeritageImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E1B2E] via-[#1C2F4B] to-[#6E2428] p-6 text-center text-[#F7F4EE] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="mb-2 h-8 w-8 text-[#D4B062]" aria-hidden="true" />
        <p className="font-serif text-lg font-medium leading-snug">
          {fallbackTitle || alt}
        </p>
        <p className="mt-1 text-xs text-[#F7F4EE]/70">Architectural Archive Plate</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0E1B2E]/10 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        style={{
          objectPosition,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
        }}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
      />
    </div>
  );
}
