# DraftedIn

A premium dark-mode Next.js app that turns rough thoughts into LinkedIn posts in 60 seconds.

## Features

- Landing page with embedded generator
- Clerk authentication with Google sign-in
- Usage limit of 3 free generations per Clerk user
- Upgrade banner linking to `[PADDLE_CHECKOUT_URL]`
- JSON-file usage tracking keyed by Clerk `userId`
- OpenAI Responses API using `gpt-5-mini`
- Tailwind CSS, responsive UI, Vercel-ready structure

## Setup

```bash
npm install
npm run dev
```

Create `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
CLERK_SECRET_KEY=your_clerk_secret_key_here
```

In `components/post-generator.tsx`, replace:

```ts
const PADDLE_CHECKOUT_URL = "[PADDLE_CHECKOUT_URL]";
```

with your real Paddle checkout URL.

## Notes

Usage is stored in `data/usage.json`. This is intentionally simple for the MVP. For production on Vercel, use a persistent database such as Neon, Supabase, PlanetScale, Turso, or Upstash instead of local JSON storage.
