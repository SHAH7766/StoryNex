import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../data/settings';
import { Logo } from './Logo';

const links = [
  { name: 'Work', path: '/portfolio' },
  { name: 'Services', path: '/services' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const Footer: React.FC = () => (
  <footer className="bg-ink pb-28 pt-16 text-white">
    <div className="container-page">
      <div className="flex flex-col justify-between gap-12 md:flex-row">
        <div className="max-w-sm space-y-4">
          <Logo />
          <p className="leading-relaxed text-muted-dark">
            Real creators filming video ads for ecommerce brands in the US, UK, Canada and Europe.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-1 self-start">
          {links.map(link => (
            <Link key={link.path} to={link.path} className="py-1.5 font-semibold text-muted-dark hover:text-white">
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="space-y-2">
          <p className="font-semibold">Email us</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-lime underline-offset-4 hover:underline">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
      <p className="mt-14 border-t border-ink-line pt-6 text-sm text-muted-dark">
        © {new Date().getFullYear()} Storynex. All rights reserved.
      </p>
    </div>
  </footer>
);
