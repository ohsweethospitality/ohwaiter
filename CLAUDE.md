# OH Waiter — ohwaiter.ai demo machine

Public-facing demo for OH Sweet Hospitality. An indie bar/restaurant operator types their venue name; we show a personalized preview of the OH Sweet growth stack: AI website + chatbot + loyalty card + trivia/ad screen, then offer a $300/mo booking CTA.

**Read first:** `./AGENTS.md` — Next.js 16 has breaking changes vs training data. Consult `node_modules/next/dist/docs/` before writing API routes, server actions, or anything non-trivial.

## Stack
- Next.js 16 (App Router) · TypeScript · Tailwind 4 · React 19
- Hosted on Vercel (auto-deploy from GitHub main)
- LLM via Anthropic API (direct calls — paymeGPT is for paying clients only, not this demo)
- Business data via Google Places API

## Brand voice (source: `../positioning.md`)
- Headline: **Chain-level tech. Indie price. Built to pay for itself.**
- Subhead: AI website + AI chatbot + loyalty + an in-house ad screen — $300/mo, designed so the screen covers the bill.
- Operator-to-operator. Direct. No agency jargon ("platform," "leverage," "solution," "transform").
- Numbers and outcomes over adjectives.

## Domains
- Production: **ohwaiter.ai** (DNS at Namecheap → host on Vercel; not wired up yet)
- Parent brand: ohsweet-hospitality.com (where serious leads close)

## Secrets
- Stored in `.env.local` (gitignored). Required keys: `ANTHROPIC_API_KEY`, `GOOGLE_PLACES_API_KEY`.
- Never paste keys in chat. Never commit `.env.local`.

## Local dev
```bash
npm run dev    # http://localhost:3000
npm run build  # production build sanity check
```
