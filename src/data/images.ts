// Photos used across the site, stored in /public/images.
// To add your own, put a file there and use its path, such as '/images/serum.jpg'.

/** Every width a photo is saved at, so phones can download a smaller copy. */
export const srcSets: Record<string, string | undefined> = {};

/** Files are named like flask-800.webp. Wide photos keep larger copies because the tall video cards crop them. */
const photo = (name: string, widths: number[]) => {
  const file = (w: number) => `/images/${name}-${w}.webp`;
  const src = file(widths[widths.length - 1]);
  srcSets[src] = widths.map(w => `${file(w)} ${w}w`).join(', ');
  return src;
};

export const images = {
  morningSkincare: photo('morning-skincare', [320, 480, 768]),
  deskUnboxing: photo('desk-unboxing', [800, 1408]),
  spf: photo('spf', [320, 480, 768]),
  deskHook: photo('desk-hook', [320, 480, 768]),
  linenJacket: photo('linen-jacket', [320, 480, 768]),
  dewDrops: photo('dew-drops', [320, 480, 768]),
  production: photo('production', [800, 1408]),
  springWardrobe: photo('spring-wardrobe', [320, 480, 768]),
  earbuds: photo('earbuds', [800, 1408]),
  flask: photo('flask', [800, 1408]),
  coldBrew: photo('cold-brew', [800, 1408]),
};

interface Framing {
  /** Which part stays visible when the photo is cut to fit, as a CSS object-position. */
  position?: string;
  /** Zooms in past app buttons and captions that are built into a few sample photos. */
  scale?: number;
  origin?: string;
}

export const framing: Record<string, Framing | undefined> = {
  [images.deskHook]: { position: '50% 25%' },
  [images.morningSkincare]: { position: '50% 20%' },
  [images.springWardrobe]: { position: '50% 10%' },
  [images.spf]: { position: '50% 25%', scale: 1.55, origin: '27% 58%' },
  [images.linenJacket]: { scale: 1.52, origin: '50% 51%' },
  [images.dewDrops]: { scale: 1.18, origin: '50% 20%' },
};
