# StoryNex

Website for Storynex, a UGC video ad studio. Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates the production site in `dist/`.

## Edit the content

- **Text, prices, FAQs, and portfolio:** `src/data/content.ts`
- **Images, and how they are cropped:** `src/data/images.ts`

### Concept videos

The portfolio's "Concepts we made ourselves" section comes from `concepts` in `src/data/content.ts`. Each one has a video and a cover image in `public/videos/`.

### Add a real video

1. Put the file in `public/videos/`, for example `public/videos/serum.mp4`.
2. In `src/data/content.ts`, add `video: '/videos/serum.mp4'` to that portfolio item.

It then plays in the pop-up, and in the hero if it is one of the first five items.

### Replace the samples

The clips are animated photos and the creators are sample profiles, both labelled on the site. Edit `videos` and `creators` in `src/data/content.ts`, then set `SHOW_SAMPLE_LABELS` to `false` in `src/data/settings.ts` once everything is real.

## Contact form and WhatsApp

Both are set in `src/data/settings.ts`:

- **`FORMSPREE_ID`:** create a form at formspree.io and paste its ID. Until then, the form opens the visitor's email app.
- **`WHATSAPP_NUMBER`:** include the country code. Until then, the WhatsApp buttons are hidden.
