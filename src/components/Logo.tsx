import React from 'react';
import { Link } from 'react-router-dom';

export const Logo: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <Link to="/" onClick={onClick} className="flex items-center gap-2.5 text-white" aria-label="Storynex home">
    <img src="/favicon.svg" alt="" width={34} height={34} />
    <span className="font-display text-2xl font-extrabold tracking-tight">Storynex</span>
  </Link>
);
