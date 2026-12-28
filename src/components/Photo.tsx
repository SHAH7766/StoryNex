import React, { useState } from 'react';
import { framing } from '../data/images';

interface PhotoProps {
  src: string;
  alt?: string;
  className?: string;
  eager?: boolean;
  /** How wide the photo is drawn, as an HTML sizes value. The default suits the video cards. */
  sizes?: string;
}

const CARD_SIZES = '(min-width: 1024px) 420px, (min-width: 768px) 50vw, 78vw';
const WIDTHS = [320, 480, 800];

/** Google-hosted photos can be requested at any width, and as WebP. Other files are used as they are. */
const srcSetFor = (src: string) =>
  /^https:\/\/lh3\.googleusercontent\.com\/.+=w\d+$/.test(src)
    ? WIDTHS.map(w => `${src.replace(/=w\d+$/, `=w${w}-rw`)} ${w}w`).join(', ')
    : undefined;

/** Fills its box with a photo, using the framing set in src/data/images.ts. */
export const Photo: React.FC<PhotoProps> = ({ src, alt = '', className = '', eager, sizes = CARD_SIZES }) => {
  // Remembers which photo has finished, so a changed src shows the loading state again.
  const [settled, setSettled] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const f = framing[src];
  const srcSet = srcSetFor(src);

  return (
    <span className={`block overflow-hidden ${settled === src ? 'bg-cream-deep' : 'photo-loading'} ${className}`}>
      {failed !== src && (
        <img
          key={src}
          ref={el => {
            if (el?.complete && el.naturalWidth && settled !== src) setSettled(src);
          }}
          srcSet={srcSet}
          sizes={srcSet && sizes}
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setSettled(src)}
          onError={() => {
            setFailed(src);
            setSettled(src);
          }}
          className="h-full w-full object-cover"
          style={{
            objectPosition: f?.position,
            transform: f?.scale ? `scale(${f.scale})` : undefined,
            transformOrigin: f?.origin,
          }}
        />
      )}
    </span>
  );
};
