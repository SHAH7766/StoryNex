import React from 'react';
import { SHOW_SAMPLE_LABELS } from '../data/settings';

export const SampleNote: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) =>
  SHOW_SAMPLE_LABELS ? <p className={`text-sm opacity-75 ${className}`}>{children}</p> : null;
