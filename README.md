# SafarSeva — Next.js + TypeScript

A frontend demo converted from the supplied React TSX source. The shared-state passenger workflows are kept together in `components/SafarSevaApp.tsx` to preserve their interactions; reusable data, visual styles, and railway background are separated into their own modules.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `app/` — Next.js App Router entry, layout and global styles
- `components/SafarSevaApp.tsx` — main interactive application and shared workflow state
- `components/layout/CustomStyles.tsx` — global visual styling component
- `components/layout/RailwayBackground.tsx` — animated railway background
- `data/railway.ts` — station, train, food and complaint demo data

## Important demo limitation

This is a frontend-only demo. Train availability, live running status, payment, PNR generation, food ordering and complaint tracking use local mock data/state. It is not connected to IRCTC, NTES, RailMadad, a payment processor or a real railway backend. Do not use the sample passenger or payment details for real transactions.
