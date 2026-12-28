import React from 'react';
import { Creators } from '../components/Creators';
import { CtaBand } from '../components/CtaBand';
import { Photo } from '../components/Photo';
import { images } from '../data/images';

const values = [
  { title: 'Real humans only', text: 'We vet every creator for sound quality, authenticity and storytelling. No deepfakes and no synthetic avatars.' },
  { title: 'Local voices', text: 'Creators in the United States, United Kingdom, Canada and the European Union, so accents and culture match your buyers.' },
  { title: 'Clear terms', text: 'Written ad licensing, structured review rounds and a 10 to 14 day turnaround, with no surprise retainers or royalties.' },
];

export const AboutPage: React.FC = () => (
  <>
    <section className="relative flex min-h-[min(78vh,640px)] items-end text-white">
      <Photo src={images.production} eager sizes="100vw" alt="A creator filming a makeup video under a ring light" className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
      <div className="container-page relative pb-12 pt-40 md:pb-16">
        <h1 className="max-w-4xl text-5xl leading-[1.02] md:text-7xl">
          People trust people. So we <span className="cap cap-lime">film people</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Storynex started with one belief: shoppers want genuine human connection, not polished corporate commercials.
        </p>
      </div>
    </section>
    <section className="section">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="h-section">What we hold ourselves to</h2>
        <div className="border-b border-cream-line">
          {values.map(v => (
            <div key={v.title} className="border-t border-cream-line py-7">
              <h3 className="text-2xl">{v.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <Creators />
    <CtaBand />
  </>
);
