# Architecture

## Overview

Meridian is a decoupled full-stack application:

```
┌─────────────────────┐      HTTPS/JSON      ┌──────────────────────┐
│   Next.js 15 (App)   │ ───────────────────► │  Express API (Node)  │
│  SSR/SSG + Client    │ ◄─────────────────── │  REST + JWT cookies  │
│  Tailwind / FM / GSAP│                      └─────────┬────────────┘
└─────────┬───────────┘                                │
          │ static assets                              │ Mongoose
          ▼                                            ▼
   Cloudinary (media)                          MongoDB Atlas
          ▲                                            ▲
          │                                            │
   Resend / Nodemailer  ◄──── transactional email ─────┘
          ▲
   Google OAuth (ID token verify)
```

## Frontend

- **Rendering:** Marketing pages are statically generated (SSG) for speed and SEO.
  Dashboard/admin are client components hydrating against the API.
- **Routing:** App Router with file-based routes, dynamic `services/[slug]`,
  `loading.tsx` skeletons, and `not-found.tsx`.
- **Motion layer:** `LenisProvider` drives smooth scroll and syncs GSAP
  ScrollTrigger; Framer Motion handles component-level reveals and gestures.
  All motion respects `prefers-reduced-motion`.
- **State:** Local component state + URL; server state fetched via `fetch` to the
  API. (Swap in React Query/SWR if desired.)
- **Design system:** Tokens in `globals.css` + `tailwind.config.ts`; primitives
  in `components/ui`; composed marketing blocks in `components/sections`.

## Backend

- **Express** app with `helmet`, `cors` (credentialed), rate limiting,
  `morgan` logging and centralized error handling.
- **Auth:** JWT issued as httpOnly cookie *and* bearer token. Google OAuth via
  `google-auth-library` ID-token verification. Email OTP for local sign-up.
  Role-based access control (`user`, `consultant`, `manager`, `admin`).
- **Data:** Mongoose models with indexes; aggregation pipelines power admin
  analytics (lead funnel, conversion).
- **Email automation:** `Email` service abstracts Resend (primary) with an SMTP
  Nodemailer fallback; templated welcome/OTP/reset/consultation/quote messages.
- **Storage:** Cloudinary upload helper with auto format/quality.

## Cross-cutting

- **SEO:** Per-route `generateMetadata`, Open Graph, JSON-LD Organization schema,
  `sitemap.ts`, `robots.ts`, canonical URLs.
- **Performance:** Code splitting per route, `optimizePackageImports`, font
  `display: swap`, image AVIF/WebP, lazy mounting of heavy widgets.
- **Security:** httpOnly cookies, secret-based JWT, input validation
  (`express-validator`), no user enumeration on password reset, security headers.

## Request lifecycle (example: quote submission)

1. User completes the 4-step `QuoteForm`; draft auto-saved to `localStorage`.
2. On submit → `POST /api/quotes` → `Lead` document created.
3. `Email.quoteReceived` fires a confirmation via Resend.
4. Admin sees it under **Leads**; status changes trigger `Email.quoteStatus`.
