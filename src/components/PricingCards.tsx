import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Tilt } from './Tilt';
import { packages } from '../data/content';

export const PricingCards: React.FC = () => (
  <div className="snap-row rise-3d sm:gap-5 lg:grid-cols-3">
    {packages.map(p => (
      <Tilt key={p.id} max={7}>
      <div
        className={`flex h-full flex-col rounded-card p-7 md:p-8 ${
          p.featured ? 'bg-ink text-white' : 'border border-cream-line bg-white'
        }`}
      >
        <h3 className="text-2xl">{p.name}</h3>
        <p className={`mt-2 ${p.featured ? 'text-muted-dark' : 'text-muted'}`}>{p.description}</p>
        <p className="mt-6">
          <span className={`font-display text-5xl font-extrabold tracking-tight ${p.featured ? 'text-lime' : ''}`}>{p.price}</span>
          <span className={`mt-1 block font-semibold ${p.featured ? 'text-muted-dark' : 'text-muted'}`}>{p.unit}</span>
        </p>
        <ul className="mb-8 mt-6 space-y-3">
          {p.features.map(f => (
            <li key={f} className="flex gap-3">
              <Check size={20} strokeWidth={3} className={`mt-0.5 shrink-0 ${p.featured ? 'text-lime' : ''}`} />
              {f}
            </li>
          ))}
        </ul>
        <Link to={`/contact?package=${p.id}`} className={`btn mt-auto ${p.featured ? 'btn-lime' : 'btn-ink'}`}>
          {p.cta}
        </Link>
      </div>
      </Tilt>
    ))}
  </div>
);
