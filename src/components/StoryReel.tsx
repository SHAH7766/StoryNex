import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { VideoItem } from '../types';
import { Clip } from './Clip';
import { Solid } from './Solid';

interface StoryReelProps {
  items: VideoItem[];
  onOpen: (item: VideoItem) => void;
}

/** Where a phone stands, by how many places it is from the front one. */
const pose = (offset: number) => {
  const side = Math.sign(offset);
  const far = Math.abs(offset);
  if (far === 0) return 'translateZ(60px)';
  return `translateX(${side * (far === 1 ? 68 : 104)}%) translateZ(${far * -170}px) rotateY(${side * (far === 1 ? -42 : -58)}deg)`;
};

/** Hero showcase: a ring of 3D phones that plays through creators like a social story. */
export const StoryReel: React.FC<StoryReelProps> = ({ items, onOpen }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const at = (offset: number) => (index + offset + items.length) % items.length;
  /** Shortest way round, so the ring never spins backwards past everyone. */
  const offsetOf = (i: number) => {
    const d = (i - index + items.length) % items.length;
    return d > items.length / 2 ? d - items.length : d;
  };

  const stage = useRef<HTMLDivElement>(null);
  const lean = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    stage.current?.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 26}deg`);
    stage.current?.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 16}deg`);
  };
  const settle = () => {
    stage.current?.style.setProperty('--rx', '0deg');
    stage.current?.style.setProperty('--ry', '0deg');
  };

  const control = 'flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white hover:bg-ink-line';

  return (
    <div className="flex flex-col items-center">
      <div className="stage relative w-[min(52vw,280px)]" onPointerMove={lean} onPointerLeave={settle}>
        <Solid shape="heart" size={72} className="absolute -left-[42%] top-[4%] z-10 max-sm:scale-75" />
        <Solid shape="play" size={84} delay={-4} className="absolute -right-[44%] bottom-[6%] z-10 max-sm:scale-75" />
        <Solid shape="star" size={54} delay={-7} className="absolute -right-[34%] -top-[2%] z-10 max-sm:scale-75" />

        <div ref={stage} className="stage-lean relative aspect-[9/16]">
          {items.map((item, i) => {
            const offset = offsetOf(i);
            const active = offset === 0;
            return (
              <div key={item.id} className="phone" style={{ transform: pose(offset), opacity: Math.abs(offset) > 1 ? 0.85 : 1 }}>
                {/* Slices behind the screen give the phone its thickness. */}
                {[1, 2, 3].map(n => (
                  <span key={n} aria-hidden="true" className="phone-slice" style={{ transform: `translateZ(${n * -6}px)` }} />
                ))}
                <button
                  type="button"
                  onClick={() => (active ? onOpen(item) : setIndex(i))}
                  aria-label={active ? `View ${item.title}` : undefined}
                  aria-hidden={!active}
                  tabIndex={active ? 0 : -1}
                  className={`absolute inset-0 block overflow-hidden rounded-[1.75rem] bg-ink text-left text-white ring-[6px] ring-ink ${paused ? 'clip-paused' : ''}`}
                >
                  <Clip image={item.image} video={item.video} captions={item.captions} live={active} captionAt="bottom-[40%] sm:bottom-[31%]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

                  {active && (
                    <span className="absolute inset-x-4 top-4 flex gap-1.5">
                      {items.map((bar, b) => (
                        <span key={bar.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/35">
                          {b < index && <span className="block h-full bg-white" />}
                          {b === index && (
                            <span
                              onAnimationEnd={() => setIndex(at(1))}
                              style={{ animationPlayState: paused ? 'paused' : 'running' }}
                              className="story-fill block h-full bg-white"
                            />
                          )}
                        </span>
                      ))}
                    </span>
                  )}

                  <span className="absolute inset-x-5 bottom-5">
                    <span className="block text-sm font-semibold text-lime">{item.creator}</span>
                    <span className="mt-0.5 block font-display text-xl font-bold leading-tight">{item.title}</span>
                    <span className="mt-1 block text-sm text-white/80">{item.location}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative mt-8 flex gap-2">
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
