import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { Photo } from '../components/Photo';
import { SampleNote } from '../components/SampleNote';
import { VideoCard } from '../components/VideoCard';
import { VideoModal } from '../components/VideoModal';
import { categories, concepts, videos } from '../data/content';
import type { VideoItem } from '../types';

export const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof categories)[number]['id']>('all');
  const [selected, setSelected] = useState<VideoItem | null>(null);

  const shown = filter === 'all' ? videos : videos.filter(v => v.category === filter);

  return (
    <>
      <section className="overflow-hidden bg-ink text-white">
        <div className="container-page grid items-center gap-8 pt-12 lg:grid-cols-[1fr_1.15fr] lg:pt-0">
          <div className="lg:py-28">
            <h1 className="text-5xl leading-[1.02] md:text-7xl">
              Real people, <span className="cap cap-lime">real rooms</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-dark">
              Creator-led videos for beauty, fashion, tech and home brands, made for TikTok, Meta and YouTube.
            </p>
            <SampleNote className="mt-4">Sample photos, shown to preview the style.</SampleNote>
          </div>
          <div aria-hidden="true" className="wall-stage h-[260px] overflow-hidden lg:h-[600px]">
            <div className="wall-3d grid grid-cols-3 gap-4">
              {[0, 1, 2].map(col => {
                const column = videos.filter((_, i) => i % 3 === col);
                return (
                  <div key={col} className="wall-column self-start">
                    {[...column, ...column].map((v, i) => (
                      <Photo key={i} src={v.image} eager sizes="(min-width: 1024px) 320px, 50vw" className="mb-4 aspect-[9/14] w-full rounded-card" />
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section overflow-clip">
        <div className="container-page">
          <h2 className="h-section max-w-2xl">Concepts we made ourselves</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Five 15-second ad ideas, start to finish. The products are drawn, and none of these are client work.
          </p>
          <div className="snap-row rise-3d mt-10 sm:grid-cols-3 lg:grid-cols-5">
            {concepts.map(v => (
              <VideoCard key={v.id} item={v} onOpen={setSelected} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-cream-line pb-20 pt-16 md:pb-28">
        <div className="container-page mb-4">
          <h2 className="h-section max-w-2xl">Styles we can film</h2>
          <SampleNote className="mt-3">Sample work, shown to preview the style.</SampleNote>
        </div>
        <div className="sticky top-[72px] z-20 bg-cream py-4">
          <div className="container-page no-scrollbar flex gap-2 overflow-x-auto py-1" role="group" aria-label="Filter by category">
            {categories.map(c => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
                className={`min-h-[2.75rem] whitespace-nowrap rounded-full px-5 text-[15px] font-semibold transition-colors ${
                  filter === c.id ? 'bg-ink text-white' : 'bg-cream-deep hover:bg-cream-line'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="container-page mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {shown.length === 0 && (
            <div role="status" className="flex flex-col items-start justify-center gap-4">
              <p className="text-lg font-semibold">No videos here yet.</p>
              <button type="button" onClick={() => setFilter('all')} className="btn btn-line">
                See all videos
              </button>
            </div>
          )}
          {shown.map(v => (
            <VideoCard key={v.id} item={v} onOpen={setSelected} />
          ))}
          <Link
            to="/contact"
            className="flex aspect-[9/14] flex-col justify-between rounded-card border-2 border-dashed border-ink p-5 transition-colors hover:bg-lime"
          >
            <ArrowRight size={28} />
            <span className="font-display text-2xl font-bold leading-tight md:text-3xl">Your product could be here</span>
          </Link>
        </div>
      </section>

      <CtaBand />
      <VideoModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
};
