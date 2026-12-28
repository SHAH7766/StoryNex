import React from 'react';

const shapes = {
  play: { body: 'M26 4h48a22 22 0 0 1 22 22v48a22 22 0 0 1-22 22H26A22 22 0 0 1 4 74V26A22 22 0 0 1 26 4z', mark: 'M40 30v40l32-20z', face: '#161711', side: '#3a3d30', markFill: '#c9f15d' },
  heart: { body: 'M50 90C20 66 5 50 5 31 5 16 16 7 28 7c9 0 17 5 22 14C55 12 63 7 72 7c12 0 23 9 23 24 0 19-15 35-45 59z', mark: '', face: '#ff5d4a', side: '#c93625', markFill: 'none' },
  star: { body: 'M50 5l13 29 32 4-24 21 7 32-28-16-28 16 7-32L5 38l32-4z', mark: '', face: '#ffffff', side: '#c4c2b6', markFill: 'none' },
} as const;

const LAYERS = 7;

/** A solid icon with real thickness that turns in 3D, built from stacked slices. */
export const Solid: React.FC<{ shape: keyof typeof shapes; size: number; className?: string; delay?: number }> = ({
  shape,
  size,
  className = '',
  delay = 0,
}) => {
  const s = shapes[shape];
  const step = (size * 0.24) / (LAYERS - 1);
  return (
    <span aria-hidden="true" className={`solid pointer-events-none ${className}`} style={{ width: size, height: size }}>
      <span className="solid-spin" style={{ animationDelay: `${delay}s` }}>
        {Array.from({ length: LAYERS }, (_, i) => {
          const outside = i === 0 || i === LAYERS - 1;
          return (
            <svg key={i} viewBox="0 0 100 100" style={{ transform: `translateZ(${(i - (LAYERS - 1) / 2) * step}px)` }}>
              <path d={s.body} fill={outside ? s.face : s.side} />
              {outside && s.mark && <path d={s.mark} fill={s.markFill} />}
            </svg>
          );
        })}
      </span>
    </span>
  );
};
