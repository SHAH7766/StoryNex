import React from 'react';
import { services } from '../data/content';
import { Photo } from './Photo';
import { Tilt } from './Tilt';

/** Set `detailed` to also list what the customer receives. */
export const ServiceCards: React.FC<{ detailed?: boolean }> = ({ detailed }) => (
  <div className={detailed ? 'grid gap-x-8 gap-y-14 md:grid-cols-2' : 'snap-row rise-3d gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3'}>
    {services.map(s => (
      <article key={s.title} className={detailed ? 'rise-3d' : undefined}>
        <Tilt glare max={9}>
          <Photo src={s.image} className={`w-full rounded-card ${detailed ? 'aspect-[3/2]' : 'aspect-[4/3]'}`} />
        </Tilt>
        {detailed ? <h2 className="mt-5 text-3xl">{s.title}</h2> : <h3 className="mt-5 text-2xl">{s.title}</h3>}
        <p className="mt-2 leading-relaxed text-muted">{s.description}</p>
        {detailed && (
          <p className="mt-4 border-t border-cream-line pt-4">
            <span className="text-muted">You get: </span>
            <span className="font-semibold">{s.deliverable}</span>
          </p>
        )}
      </article>
    ))}
  </div>
);
