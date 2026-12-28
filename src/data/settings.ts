/** Where briefs and direct emails go. */
export const CONTACT_EMAIL = 'josephmichael0084@gmail.com';

/**
 * WhatsApp number with country code, e.g. '+44 7700 900123'.
 * The WhatsApp buttons stay hidden while this is empty.
 */
export const WHATSAPP_NUMBER = '';

/**
 * Formspree form ID: the last part of https://formspree.io/f/XXXXXXXX
 * While this is empty, the contact form opens the visitor's email app instead.
 */
export const FORMSPREE_ID = '';

/**
 * Marks the placeholder clips and creator profiles as samples.
 * Set to false once they have all been replaced with real ones.
 */
export const SHOW_SAMPLE_LABELS = true;

const digits = WHATSAPP_NUMBER.replace(/\D/g, '');
const greeting = 'Hi Storynex, I’d like to know more about UGC videos for my brand.';

export const whatsappUrl = digits ? `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}` : null;
export const formEndpoint = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : null;
