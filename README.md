# Summit Flooring Website

Professional flooring contractor website for **Summit Flooring** — Denver metro hardwood, LVP, laminate installation, refinishing, and repair. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL` — production URL (e.g. `https://summitflooring.com`)
- `NEXT_PUBLIC_PHONE_DISPLAY` / `NEXT_PUBLIC_PHONE_NUMBER` — business phone
- `BUSINESS_EMAIL` / `RESEND_API_KEY` — estimate & contact form delivery
- `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL` — Google reviews link

See `.env.example` for the full list.

## Deploy

The site is designed for Vercel or any Node.js host:

```bash
npm run build
npm start
```

Set environment variables in your hosting provider before going live.

## Repository

https://github.com/nakazone/summit-website
