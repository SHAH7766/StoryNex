import React from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../data/settings';

/** Renders nothing until a WhatsApp number is set in src/data/settings.ts. */
export const WhatsAppLink: React.FC<{ className?: string }> = ({ className = '' }) =>
  whatsappUrl && (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      className={`btn bg-[#25d366] text-ink hover:bg-white ${className}`}
    >
      <MessageCircle size={20} />
      WhatsApp
    </a>
  );
