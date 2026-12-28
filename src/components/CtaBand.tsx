import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Solid } from './Solid';

export const CtaBand: React.FC = () => (
  <section className="overflow-clip bg-lime py-20 md:py-28">
    <div className="container-page flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div>
        <h2 className="rise-3d max-w-3xl text-5xl leading-none md:text-7xl">Got a product? Let’s get it on camera.</h2>
        <p className="mt-6 max-w-xl text-lg">
          Tell us what you sell and who buys it. We’ll reply within 24 hours with creators who fit.
        </p>
      </div>
      <div className="flex flex-col items-start gap-10 lg:items-center">
        <Solid shape="play" size={150} className="relative ml-4 lg:ml-0" />
        <Link to="/contact" className="btn btn-ink px-8 py-4 text-lg">
          Start a project <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  </section>
);
