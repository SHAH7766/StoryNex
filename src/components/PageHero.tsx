import React from 'react';
import { Solid } from './Solid';

interface PageHeroProps {
  title: React.ReactNode;
  text: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({ title, text, children }) => (
  <section className="overflow-clip bg-lime pb-14 pt-14 md:pb-20 md:pt-20">
    <div className="container-page relative">
      <Solid shape="heart" size={120} className="absolute right-[16%] top-0 hidden lg:block" />
      <Solid shape="play" size={150} delay={-5} className="absolute bottom-0 right-[5%] hidden lg:block" />
      <h1 className="max-w-4xl text-5xl leading-none md:text-7xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">{text}</p>
      {children}
    </div>
  </section>
);
