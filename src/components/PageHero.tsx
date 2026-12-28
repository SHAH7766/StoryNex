import React from 'react';

interface PageHeroProps {
  title: React.ReactNode;
  text: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({ title, text, children }) => (
  <section className="bg-lime pb-14 pt-14 md:pb-20 md:pt-20">
    <div className="container-page">
      <h1 className="max-w-4xl text-5xl leading-none md:text-7xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">{text}</p>
      {children}
    </div>
  </section>
);
