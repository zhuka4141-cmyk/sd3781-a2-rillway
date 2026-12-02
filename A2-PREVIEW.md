# SD3781 Assignment 2 preview

This DS-Starter working copy implements the three-screen Rillway Cabin class demo. The Figma prototype and page plans supplied the references. Codex built this preview. The course's student approvals and Storybook sign-offs are tracked separately in the Review Log.

## Run locally

Use Node.js 22 or newer and pnpm 10.27.0.

```sh
pnpm install --frozen-lockfile
pnpm exec vite build --config vite.preview.config.ts
pnpm build-storybook
node serve-preview.mjs
```

Open http://127.0.0.1:4173/ for the website or http://127.0.0.1:4173/storybook/ for Storybook. Select **SD3781 A2 / Stays** in the Storybook sidebar. The preview site uses Home, Listing Detail and Booking Confirmation routes. The same four credited images are used in the Figma design and this site.

The demo covers one listing and a fixed trip. It includes no account, payment or reservation service. Photo and font credits are in `src/a2/PHOTO-CREDITS.md` and `src/a2/Inter-OFL.txt`.
