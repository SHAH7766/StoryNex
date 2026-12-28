import React from 'react';
import { CtaBand } from '../components/CtaBand';
import { Faq } from '../components/Faq';
import { PricingCards } from '../components/PricingCards';

export const PricingPage: React.FC = () => (
  <>
    <section className="pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="container-page">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h1 className="text-5xl leading-[1.05] md:text-6xl">
            5 videos <span className="cap">for $150</span>
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Start small, run a full campaign, or set up a monthly supply. No hidden fees.
          </p>
        </div>
        <PricingCards />
      </div>
    </section>
    <div className="bg-cream-deep">
      <Faq />
    </div>
    <CtaBand />
  </>
);
