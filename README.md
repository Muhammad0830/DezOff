# DezOff (PestGuardPro)

Professional dezinfeksiya va zararkunandalarga qarshi kurash xizmatlari uchun veb-ilova.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **UI Library:** React 19 & TypeScript
- **Styling:** Tailwind CSS & shadcn/ui (`zinc` base color, RSC enabled, custom brand palette)
- **Icons:** Lucide React
- **Forms & Validation:** React Hook Form & Zod
- **State / Data:** TanStack React Query

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the development server with Turbopack
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   └── pest/[id]/page.tsx
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── Providers.tsx    # Client providers (Theme, QueryClient, Tooltip)
│   └── ...              # Page sections & navigation
├── data/
│   └── pests.ts         # Pest catalog data
├── hooks/
└── lib/
    └── utils.ts
```

## Repository

Connected to [https://github.com/Muhammad0830/DezOff](https://github.com/Muhammad0830/DezOff).
