import React from 'react';
import { CtaBand } from '../components/CtaBand';
import { Faq } from '../components/Faq';
import { PageHero } from '../components/PageHero';
import { ServiceCards } from '../components/ServiceCards';

export const ServicesPage: React.FC = () => (
  <>
    <PageHero
      title={
        <>
          Every kind of video <span className="cap">your ads need</span>
        </>
      }
      text="We handle the idea, the script, the creator, the edit and the final formats. Pick one service or combine several in a campaign."
    />
    <section className="section">
      <div className="container-page">
        <ServiceCards detailed />
      </div>
    </section>
    <div className="bg-cream-deep">
      <Faq />
    </div>
    <CtaBand />
  </>
);
