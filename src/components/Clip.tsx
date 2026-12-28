import React from 'react';
import { Photo } from './Photo';

interface ClipProps {
  image: string;
  captions: [string, string, string];
  video?: string;
  alt?: string;
  /** Plays all the time instead of only on hover. */
  live?: boolean;
  /** Tailwind position for the captions. */
  captionAt?: string;
}

/** Plays the real video when there is one, otherwise an animated photo with captions. Fills its parent. */
export const Clip: React.FC<ClipProps> = ({ image, captions, video, alt, live, captionAt = 'bottom-[9%]' }) => {
  if (video) {
    return (
      <video
        src={video}
        poster={image}
        aria-label={alt}
        muted
        loop
        playsInline
        autoPlay={live}
        preload={live ? 'auto' : 'none'}
        onMouseEnter={e => void e.currentTarget.play().catch(() => undefined)}
        onMouseLeave={e => !live && e.currentTarget.pause()}
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  return (
    <span className={`absolute inset-0 block overflow-hidden ${live ? 'clip-live' : ''}`}>
      <span className="clip-camera block h-full w-full">
        <Photo src={image} alt={alt} eager={live} className="h-full w-full" />
      </span>
      <span aria-hidden="true" className={`absolute inset-x-3 grid justify-items-center ${captionAt}`}>
        {captions.map((line, i) => (
          <span
            key={line}
            style={{ animationDelay: `${i === 0 ? 0 : i * 2.5 - 7.5}s` }}
            className="clip-caption col-start-1 row-start-1 self-end rounded-lg bg-white px-2.5 py-1 text-center text-[15px] font-extrabold leading-tight text-ink"
          >
            {line}
          </span>
        ))}
      </span>
    </span>
  );
};
