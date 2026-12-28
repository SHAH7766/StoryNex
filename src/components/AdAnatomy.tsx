import React, { useState } from 'react';
import { images } from '../data/images';
import { Photo } from './Photo';

const parts = [
  { name: 'Hook', from: 0, to: 3, job: 'Stop the scroll.', text: 'The first 3 seconds decide whether anyone sees the rest. We film several versions so you can test which one wins.', line: '“I was today years old when I found out I’d been doing this wrong.”', image: images.deskHook },
  { name: 'Problem', from: 3, to: 9, job: 'Make it feel familiar.', text: 'The creator describes a frustration your buyers already have, in the words they would use themselves.', line: '“Every sunscreen I tried left my face looking grey.”', image: images.spf },
  { name: 'Demo', from: 9, to: 19, job: 'Show it working.', text: 'Hands, texture, sound and real light. The product earns attention by being used, not described.', line: '“Watch what happens when I blend it in.”', image: images.dewDrops },
  { name: 'Proof', from: 19, to: 26, job: 'Settle the doubt.', text: 'A result, a reaction or an honest opinion that answers the question stopping people from buying.', line: '“Three weeks in, and it’s still the first thing I reach for.”', image: images.morningSkincare },
  { name: 'Call to action', from: 26, to: 30, job: 'Tell them what to do next.', text: 'One clear next step, worded for the platform where the ad will run.', line: '“It’s linked right here. Start with the small one.”', image: images.flask },
];

/** Interactive breakdown of how a 30-second ad is structured. */
export const AdAnatomy: React.FC = () => {
  const [active, setActive] = useState(0);
  const part = parts[active];

  return (
    <div>
      <div className="grid items-center gap-8 md:grid-cols-[320px_1fr] md:gap-14">
        <div aria-hidden="true" className="prism mx-auto">
          <div className="prism-turn" style={{ transform: `translateZ(calc(var(--r) * -1)) rotateY(${active * -72}deg)` }}>
            {parts.map((p, i) => (
              <div key={p.name} className="prism-face" style={{ transform: `rotateY(${i * 72}deg) translateZ(var(--r))` }}>
                <Photo src={p.image} className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="md:min-h-[300px]">
          <div key={part.name} className="swap-in">
          <p className="font-semibold text-lime">
            Seconds {part.from} to {part.to}
          </p>
          <h3 className="mt-2 text-3xl md:text-5xl">{part.job}</h3>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-dark">{part.text}</p>
          <p className="mt-6 max-w-xl border-t border-ink-line pt-5">
            <span className="text-sm text-muted-dark">Example line</span>
            <span className="mt-1 block font-display text-xl font-semibold md:text-2xl">{part.line}</span>
          </p>
          </div>
        </div>
      </div>

      {/* On wide screens each block is as wide as its share of the 30 seconds. */}
      <div className="mt-10 flex flex-wrap gap-2 md:flex-nowrap" role="group" aria-label="Parts of a 30-second ad">
        {parts.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            style={{ flexGrow: p.to - p.from }}
            className={`rounded-xl px-4 py-4 text-left font-bold transition-colors md:min-w-[110px] md:basis-0 ${
              i === active ? 'bg-lime text-ink' : 'bg-ink-line text-white hover:bg-white hover:text-ink'
            }`}
          >
            <span className="block whitespace-nowrap">{p.name}</span>
            <span className="block text-sm font-medium opacity-80">
              {p.from}–{p.to}s
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
