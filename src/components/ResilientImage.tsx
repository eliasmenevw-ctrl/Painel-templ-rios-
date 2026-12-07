import React, { useState } from 'react';
import { TemplariosCrest } from './TemplariosCrest';

interface ResilientImageProps {
  src: string | null | undefined;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Componente de imagem otimizada com fallback garantido (Zero-Broken-Image Policy).
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = 'h-full w-full object-cover',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#18181D] via-[#101014] to-[#09090B] p-6 text-center"
      >
        <TemplariosCrest size={42} className="opacity-70" />
        <span className="font-display text-sm tracking-wider text-zinc-400 uppercase">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
