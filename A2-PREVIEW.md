# SD3781 Assignment 2 preview

This DS-Starter working copy implements an interactive cabin booking class demo. The Figma prototype and page plans supplied the initial references. The interactive preview extends the original flow to all four cabins. Codex built this preview.

## Run locally

Use Node.js 22 or newer and pnpm 10.27.0.

```sh
pnpm install --frozen-lockfile
pnpm exec vite build --config vite.preview.config.ts
pnpm build-storybook
node serve-preview.mjs
```

Open http://127.0.0.1:4173/ for the website or http://127.0.0.1:4173/storybook/ for Storybook. Select **SD3781 A2 / Stays** in the Storybook sidebar. The preview site uses Home, Listing Detail and Booking Confirmation routes. The same four credited images are used in the Figma design and this site.

Search filters the four demo cabins by destination, sample week and guest count. Each cabin has a detail page, a full-size photo and a simulated reservation with editable dates and guests. Favorites, display currency and the hosting draft are stored in the current browser. Bookings and exchange rates are for demonstration. Photo and font credits are in `src/a2/PHOTO-CREDITS.md` and `src/a2/Inter-OFL.txt`.
