import React, { useRef } from 'react';

interface TiltProps {
  children: React.ReactNode;
  className?: string;
  /** The most it leans, in degrees. */
  max?: number;
  /** Adds a highlight that follows the mouse. */
  glare?: boolean;
}

/** Leans its content toward the mouse in 3D. Touch and reduced-motion visitors see it flat (see .tilt in index.css). */
export const Tilt: React.FC<TiltProps> = ({ children, className = '', max = 12, glare }) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      el.style.setProperty('--ry', `${(x - 0.5) * 2 * max}deg`);
      el.style.setProperty('--rx', `${(0.5 - y) * 2 * max}deg`);
      el.style.setProperty('--gx', `${x * 100}%`);
      el.style.setProperty('--gy', `${y * 100}%`);
    });
  };

  const reset = () => {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };

  // The outer box stays still, so the lean never moves the edge away from the mouse.
  return (
    <div onPointerMove={move} onPointerLeave={reset} className={`tilt-area ${className}`}>
      <div ref={ref} className="tilt h-full">
        {children}
        {glare && <span aria-hidden="true" className="tilt-glare rounded-card" />}
      </div>
    </div>
  );
};
