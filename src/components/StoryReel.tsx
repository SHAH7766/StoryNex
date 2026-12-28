import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { VideoItem } from '../types';
import { Clip } from './Clip';
import { Photo } from './Photo';

interface StoryReelProps {
  items: VideoItem[];
  onOpen: (item: VideoItem) => void;
}

/** Hero showcase that plays through creators like a social story. */
export const StoryReel: React.FC<StoryReelProps> = ({ items, onOpen }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const at = (offset: number) => (index + offset + items.length) % items.length;
  const current = items[index];
  const control = 'flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white hover:bg-ink-line';

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[min(54vw,290px)]">
        {[-1, 1].map(side => (
          <Photo
            key={side}
            eager
            src={items[at(side)].image}
            className={`absolute inset-0 h-full w-full rounded-[1.75rem] ${
              side < 0 ? '-translate-x-[38%] -rotate-[9deg]' : 'translate-x-[38%] rotate-[9deg]'
            } scale-90`}
          />
        ))}

        <button
          type="button"
          onClick={() => onOpen(current)}
          aria-label={`View ${current.title}`}
          className="relative block aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] bg-ink text-left text-white ring-[6px] ring-ink"
        >
          <span key={current.id} className={`swap-in absolute inset-0 ${paused ? 'clip-paused' : ''}`}>
            <Clip image={current.image} video={current.video} captions={current.captions} live captionAt="bottom-[40%] sm:bottom-[31%]" />
          </span>
          <span className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

          <span className="absolute inset-x-4 top-4 flex gap-1.5">
            {items.map((item, i) => (
              <span key={item.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/35">
                {i < index && <span className="block h-full bg-white" />}
                {i === index && (
                  <span
                    key={index}
                    onAnimationEnd={() => setIndex(at(1))}
                    style={{ animationPlayState: paused ? 'paused' : 'running' }}
                    className="story-fill block h-full bg-white"
                  />
                )}
              </span>
            ))}
          </span>

          <span className="absolute inset-x-5 bottom-5">
            <span className="block text-sm font-semibold text-lime">{current.creator}</span>
            <span className="mt-0.5 block font-display text-xl font-bold leading-tight">{current.title}</span>
            <span className="mt-1 block text-sm text-white/80">{current.location}</span>
          </span>
        </button>
      </div>

      <div className="relative mt-6 flex gap-2">
        <button type="button" className={control} onClick={() => setIndex(at(-1))} aria-label="Previous creator">
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className={`${control} motion-reduce:hidden`}
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
        <button type="button" className={control} onClick={() => setIndex(at(1))} aria-label="Next creator">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
