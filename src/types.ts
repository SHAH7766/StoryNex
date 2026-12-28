export type Category = 'beauty' | 'tech' | 'fashion' | 'lifestyle' | 'home';

export interface VideoItem {
  id: string;
  title: string;
  category: Category;
  format: string;
  platform: string;
  creator: string;
  /** Left out for concepts, which are not filmed anywhere. */
  location?: string;
  duration: string;
  image: string;
  /** Path to a real video file, e.g. '/videos/serum.mp4'. Without it, the still image is shown. */
  video?: string;
  /** Three short lines shown over the clip, like captions on a social video. */
  captions: [string, string, string];
  description: string;
  /** Made by Storynex to show an idea, not for a client. */
  concept?: boolean;
}

export interface Creator {
  handle: string;
  location: string;
  specialties: string[];
  image: string;
  captions: [string, string, string];
}

export interface ServiceItem {
  title: string;
  description: string;
  deliverable: string;
  image: string;
}

export interface PricingTier {
  id: 'starter' | 'campaign' | 'performance';
  name: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
}
