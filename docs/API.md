# API Reference

Base URL: `/api` · Auth via httpOnly `token` cookie or `Authorization: Bearer <jwt>`.

## Auth
| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | `/auth/register` | name, email, phone, password | Create user (unverified) + send OTP |
| POST | `/auth/verify-otp` | email, code | Verify email, activate, return JWT |
| POST | `/auth/login` | email, password | Email/password login |
| POST | `/auth/google` | credential (ID token) | Google OAuth login/signup |
| POST | `/auth/forgot-password` | email | Send reset link (no enumeration) |
| POST | `/auth/reset-password` | token, password | Set new password |
| POST | `/auth/logout` | — | Clear cookie |
| GET  | `/auth/me` 🔒 | — | Current user |

## Public
| Method | Endpoint | Description |
|---|---|---|
| POST | `/quotes` | Submit quote request → creates Lead + email |
| POST | `/consultations` | Book consultation + confirmation email |
| POST | `/newsletter` | Subscribe email |
| GET  | `/posts?category=&q=` | List published posts (filter/search) |
| GET  | `/posts/:slug` | Get post (increments views) |
| GET  | `/services` | List published services |
| GET  | `/testimonials` | List approved testimonials |

## Admin 🔒 (role-gated)
| Method | Endpoint | Roles | Description |
|---|---|---|---|
| GET | `/admin/leads` | admin, manager | List all leads |
| PATCH | `/admin/leads/:id` | admin, manager, consultant | Update lead (status email) |
| GET | `/admin/stats` | admin, manager | Counts + lead funnel aggregation |
| GET | `/admin/users` | admin | List users |

## Conventions
- **Success:** `2xx` with JSON `{ data }`.
- **Errors:** `{ error: string }` or `{ errors: [...] }` for validation (422).
- **Status codes:** 401 unauth, 403 forbidden, 404 missing, 409 conflict, 429 rate-limited.
- **Rate limit:** 300 req / 15 min per IP on `/api`.

## Example
```bash
curl -X POST http://localhost:5000/api/quotes \
  -H 'Content-Type: application/json' \
  -d '{"name":"Jane","email":"jane@acme.com","service":"Growth Strategy","budget":"$50k–$100k"}'
```
