import React from 'react';
import { creators } from '../data/content';
import { Clip } from './Clip';
import { Tilt } from './Tilt';
import { SampleNote } from './SampleNote';

export const Creators: React.FC = () => (
  <section className="section bg-ink text-white">
    <div className="container-page">
      <h2 className="h-section max-w-2xl">
        Meet the people <span className="cap cap-lime">behind the camera</span>
      </h2>
      <SampleNote className="mt-4">Sample profiles, shown to preview this section.</SampleNote>
      <div className="snap-row rise-3d mt-10 sm:grid-cols-2 lg:grid-cols-4">
        {creators.map(c => (
          <div key={c.handle} className="group">
            <Tilt glare>
              <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                <Clip image={c.image} captions={c.captions} alt="" />
              </div>
            </Tilt>
            <h3 className="mt-4 text-xl">{c.handle}</h3>
            <p className="text-muted-dark">{c.location}</p>
            <p className="mt-1 font-semibold text-lime">{c.specialties.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
