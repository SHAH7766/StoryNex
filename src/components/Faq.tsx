import React from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../data/content';

export const Faq: React.FC<{ limit?: number }> = ({ limit }) => (
  <section className="section">
    <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <h2 className="h-section">Questions brands ask us</h2>
      <div className="divide-y divide-cream-line border-y border-cream-line">
        {faqs.slice(0, limit).map(f => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus size={22} className="shrink-0 transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-xl pb-6 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
