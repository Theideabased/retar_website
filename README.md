# Retar website

Retar (Rehoboth Edutech & Research), built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Verify changes with `npm run lint` and `npm run build`.

## Pages

Home (`/`), About (`/about`), Training (`/programs`), Explore (`/explore`), Grants (`/grants`), and Community (`/community`). The Explore page is the directory of services and pages.

CV actions link directly to https://www.mantajobs.com/resume-builder/begin. Change the shared value in `src/lib/retar.ts` to update every CV action.

## Add WhatsApp and YouTube later

Copy `.env.example` to `.env.local` and add the official public URLs:

```env
NEXT_PUBLIC_WHATSAPP_CHANNEL_URL=https://whatsapp.com/channel/YOUR_CHANNEL_ID
NEXT_PUBLIC_YOUTUBE_CHANNEL_URL=https://www.youtube.com/@YOUR_HANDLE
```

Replace these example URLs with real channels. Restart development or rebuild the deployed site after changing them. Valid HTTPS channel URLs activate the homepage, community, and footer links. Empty or invalid values leave a clearly labelled “Coming soon” state. Public channel URLs are not secrets.

## Features still coming soon

Retar grant listings, grant email subscriptions, and new training registrations are not live. The site collects no email addresses and does not submit applications. The grants page links to independent opportunity directories and explains that applications happen with funding providers.

See [research and feature plan](docs/research-and-feature-plan.md) for the competitive research, sources, implemented changes, and a suggested rollout. Existing brown-and-gold brand decisions are documented in [brand.md](brand.md).

Before editing Next.js code, follow AGENTS.md and read the relevant installed guides under `node_modules/next/dist/docs/`.
