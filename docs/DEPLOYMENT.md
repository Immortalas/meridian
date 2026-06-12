# Deployment Guide

## Recommended topology
- **Frontend** → Vercel (Next.js native, edge CDN, image optimization)
- **Backend API** → Render / Railway / Fly.io (long-running Node service)
- **Database** → MongoDB Atlas (M10+ for production)
- **Media** → Cloudinary
- **Email** → Resend (verified sending domain)

## 1. Frontend on Vercel
1. Import the repo; root is the project directory.
2. Set env vars: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_URL`,
   `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.
3. Build command `npm run build`, output auto-detected.
4. Add your custom domain; Vercel issues TLS automatically.

## 2. Backend on Render
1. New Web Service → root `server/`.
2. Build `npm ci`, start `node index.js`.
3. Add env vars from `.env.example` (server section).
4. Set `CLIENT_URL` to your Vercel domain for CORS.

## 3. MongoDB Atlas
1. Create cluster + database user.
2. Network access: allow your API host (or 0.0.0.0/0 behind VPC peering).
3. Copy SRV string into `MONGODB_URI`.

## 4. Docker (self-hosted, all-in-one)
```bash
cp .env.example .env   # fill values
docker compose up --build -d
# web → :3000, api → :5000, mongo → :27017
```

## 5. Google OAuth
- Create OAuth client (Web) in Google Cloud Console.
- Authorized origins: your frontend domain.
- Authorized redirect URIs as needed for your flow.
- Put client id/secret in env (both frontend public id + backend).

## Post-deploy checklist
- [ ] `GET /health` returns ok
- [ ] Submit a quote → email received
- [ ] OAuth + email/password login work
- [ ] Lighthouse ≥ 95 (perf/SEO/best-practices/a11y)
- [ ] Sitemap at `/sitemap.xml`, robots at `/robots.txt`
- [ ] Security headers present (helmet + next headers)
