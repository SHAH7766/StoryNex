import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { VideoItem } from '../types';
import { Clip } from './Clip';

interface VideoModalProps {
  item: VideoItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ item, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);

  // The native dialog handles the Escape key, focus and the backdrop.
  useEffect(() => {
    if (item) ref.current?.showModal();
  }, [item]);

  if (!item) return null;

  const details = [
    ['Made for', item.platform],
    ['Format', item.format],
    ['Length', item.duration],
    ...(item.location ? [['Filmed in', item.location]] : []),
    ...(item.concept ? [['Made as', 'Our own concept, not client work']] : []),
  ];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={e => e.target === e.currentTarget && ref.current?.close()}
      aria-labelledby="video-title"
      className="m-auto max-h-[92dvh] w-[min(92vw,820px)] overflow-y-auto rounded-card bg-cream p-0 text-ink"
    >
      <div className="relative grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white hover:bg-ink-line"
        >
          <X size={20} />
        </button>
        <div className={`relative bg-ink md:aspect-[9/16] md:h-auto ${item.video ? 'h-[62dvh]' : 'aspect-square'}`}>
          {item.video ? (
            <video src={item.video} poster={item.image} controls autoPlay playsInline aria-label={item.title} className="absolute inset-0 h-full w-full object-contain" />
          ) : (
            <Clip image={item.image} captions={item.captions} live />
          )}
        </div>
        <div className="flex flex-col justify-between gap-8 p-6 md:p-8 md:pt-20">
          <div>
            <h2 id="video-title" className="text-3xl leading-tight">
              {item.title}
            </h2>
            <p className="mt-1 text-muted">{item.creator}</p>
            <p className="mt-5 leading-relaxed">{item.description}</p>
            <dl className="mt-6 divide-y divide-cream-line border-y border-cream-line">
              {details.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Link to="/contact" className="btn btn-ink">
            Get a video like this
          </Link>
        </div>
      </div>
    </dialog>
  );
};
