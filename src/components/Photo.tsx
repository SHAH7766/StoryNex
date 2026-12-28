import React from 'react';
import { framing } from '../data/images';

interface PhotoProps {
  src: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}

/** Fills its box with a photo, using the framing set in src/data/images.ts. */
export const Photo: React.FC<PhotoProps> = ({ src, alt = '', className = '', eager }) => {
  const f = framing[src];
  return (
    <span className={`block overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className="h-full w-full object-cover"
        style={{
          objectPosition: f?.position,
          transform: f?.scale ? `scale(${f.scale})` : undefined,
          transformOrigin: f?.origin,
        }}
      />
    </span>
  );
};
