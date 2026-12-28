import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const CtaBand: React.FC = () => (
  <section className="bg-lime py-20 md:py-28">
    <div className="container-page flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div>
        <h2 className="max-w-3xl text-5xl leading-none md:text-7xl">Got a product? Let’s get it on camera.</h2>
        <p className="mt-6 max-w-xl text-lg">
          Tell us what you sell and who buys it. We’ll reply within 24 hours with creators who fit.
        </p>
      </div>
      <Link to="/contact" className="btn btn-ink px-8 py-4 text-lg">
        Start a project <ArrowRight size={20} />
      </Link>
    </div>
  </section>
);
