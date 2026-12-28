# DezOff

Toshkentda uy, hovli va ofislar uchun dezinfeksiya hamda zararkunandalarga qarshi kurash xizmati veb-sayti.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **UI:** React 19, TypeScript, Tailwind CSS 3, shadcn/ui, Lucide React
- **Fonts:** Manrope (headings) + Inter (body) via `next/font/google`
- **Lead Notifications:** Telegram Bot API via server-only `POST /api/lead`

## Environment Variables

Create a `.env.local` file (see `.env.example` — never commit `.env.local`):

```env
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

Set the same two variables in Vercel Project Settings → Environment Variables before deploying.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start development server with Turbopack
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript compiler check

## Project Structure

```text
src/
├── app/
│   ├── api/lead/route.ts    # POST-only Telegram lead submission endpoint
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx           # Metadata, LocalBusiness JSON-LD, Navbar, Footer, StickyMobileBar
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── pest/[id]/page.tsx   # SSG pest detail pages
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── PestIcon.tsx         # Inline SVG pest icons
│   ├── ui/                  # shadcn/ui components
│   └── ...                  # Landing page sections & navigation
├── data/
│   ├── pests.ts             # Pest catalog data
│   └── site.ts              # Single source of truth for brand, phone, area, hours, prices, site URL
└── lib/
    ├── lead-validation.ts   # Uzbek +998 phone normalization & field validation
    └── utils.ts
```
