import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AdAnatomy } from '../components/AdAnatomy';
import { Creators } from '../components/Creators';
import { CtaBand } from '../components/CtaBand';
import { Faq } from '../components/Faq';
import { PricingCards } from '../components/PricingCards';
import { SampleNote } from '../components/SampleNote';
import { ServiceCards } from '../components/ServiceCards';
import { StoryReel } from '../components/StoryReel';
import { VideoCard } from '../components/VideoCard';
import { VideoModal } from '../components/VideoModal';
import { platforms, steps, testimonials, videos } from '../data/content';
import type { VideoItem } from '../types';

export const HomePage: React.FC = () => {
  const [selected, setSelected] = useState<VideoItem | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-lime">
        <div className="container-page grid items-center gap-8 py-9 md:gap-14 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          <div>
            <h1 className="text-[clamp(2.75rem,7vw,5.75rem)] font-extrabold leading-[1]">
              Ads that feel like a <span className="cap whitespace-nowrap">friend’s story</span>
            </h1>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed md:mt-6 md:text-xl">
              Real creators film your product for TikTok, Reels and Shorts. Get 5 videos for $150, ready to run in 10 to 14 days.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 md:mt-8 md:gap-3">
              <Link to="/contact" className="btn btn-ink px-5 md:px-7 md:py-4">
                Start a project <ArrowRight size={18} />
              </Link>
              <Link to="/portfolio" className="btn btn-line px-5 md:px-7 md:py-4">
                See the work
              </Link>
            </div>
          </div>
          <StoryReel items={videos.slice(0, 5)} onOpen={setSelected} />
        </div>
      </section>

      {/* Platforms */}
      <section aria-label="Platforms we make videos for" className="overflow-hidden bg-ink py-5 text-white">
        <div className="marquee flex w-max">
          {[0, 1, 2, 3].map(copy => (
            <ul key={copy} aria-hidden={copy > 0} className="flex">
              {platforms.map(p => (
                <li key={p} className="flex items-center whitespace-nowrap font-display text-xl font-semibold">
                  <span className="px-7">{p}</span>
                  <span className="h-2 w-2 rounded-full bg-lime" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Work */}
      <section className="section overflow-hidden">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="h-section max-w-2xl">Made to feel like your feed</h2>
            <Link to="/portfolio" className="inline-flex items-center gap-2 font-bold underline underline-offset-4 hover:no-underline">
              See all the work <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <div className="thin-scrollbar mt-10 flex snap-x scroll-px-[max(1.25rem,calc((100%-1216px)/2))] gap-5 overflow-x-auto px-[max(1.25rem,calc((100%-1216px)/2))] pb-6 md:scroll-px-[max(2rem,calc((100%-1216px)/2))] md:px-[max(2rem,calc((100%-1216px)/2))]">
          {videos.slice(3, 10).map(v => (
            <div key={v.id} className="w-[64vw] max-w-[272px] shrink-0 snap-start">
              <VideoCard item={v} onOpen={setSelected} />
            </div>
          ))}
        </div>
        <div className="container-page">
          <SampleNote className="mt-2">Sample work, shown to preview the style.</SampleNote>
        </div>
      </section>

      {/* Anatomy of an ad */}
      <section className="section bg-ink text-white">
        <div className="container-page">
          <div className="mb-12 max-w-2xl">
            <h2 className="h-section">What happens in 30 seconds</h2>
            <p className="mt-4 text-lg text-muted-dark">
              Natural doesn’t mean unplanned. Tap through the parts of a video to see what each one is there to do.
            </p>
          </div>
          <AdAnatomy />
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="h-section max-w-2xl">One team, from the script to the final cut</h2>
            <Link to="/services" className="inline-flex items-center gap-2 font-bold underline underline-offset-4 hover:no-underline">
              Compare services <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-10">
            <ServiceCards />
          </div>
        </div>
      </section>

      <Creators />

      {/* Process */}
      <section className="section bg-cream-deep">
        <div className="container-page">
          <div>
            <h2 className="h-section max-w-2xl">Brief to finished ads in two weeks</h2>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-5">
            {steps.map(s => (
              <li key={s.title} className="relative border-l-2 border-ink pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pt-6">
                <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-ink bg-lime md:-top-[9px] md:left-0" />
                <p className="text-sm font-semibold text-muted">{s.when}</p>
                <h3 className="mt-1 text-2xl">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section className="section">
        <div className="container-page">
          <div className="mb-12">
            <h2 className="h-section max-w-2xl">Prices you can see before you email us</h2>
          </div>
          <PricingCards />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-ink text-white">
        <div className="container-page grid gap-12 md:grid-cols-2 md:gap-16">
          {testimonials.map(t => (
            <figure key={t.role} className="flex flex-col justify-between gap-6">
              <blockquote className="font-display text-2xl font-semibold leading-snug md:text-3xl">“{t.quote}”</blockquote>
              <figcaption>
                <span className="block font-bold text-lime">{t.role}</span>
                <span className="text-muted-dark">{t.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Faq limit={4} />
      <CtaBand />

      <VideoModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
};
