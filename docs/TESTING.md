# Testing Strategy

## Layers
| Layer | Tool | Scope |
|---|---|---|
| Unit | Vitest + Testing Library | utils (`cn`, `readingTime`), UI components, motion variants |
| Integration | Vitest + Supertest | Express routes, auth flow, validation, RBAC |
| E2E | Playwright | preloader → homepage, nav, quote form steps, newsletter confetti, dashboard render |
| Visual/a11y | Playwright + axe | key pages, reduced-motion, color contrast |
| Perf | Lighthouse CI | budget: LCP < 2.5s, CLS < 0.1, TBT < 200ms |

## Targets
- Statements/branches ≥ 80% on `lib/` and `server/`.
- All API endpoints have happy-path + auth-failure + validation tests.

## Example commands
```bash
npm test               # unit (frontend)
cd server && npm test  # integration (api)
npm run test:e2e       # Playwright
```

## Critical E2E scenarios
1. First visit shows preloader, then homepage hero renders.
2. Nav links route correctly; navbar shrinks on scroll.
3. Service card opens modal with overview/benefits/process.
4. Quote form validates each step and submits; success screen shows.
5. Newsletter validates email + fires confetti on success.
6. Auth: register → OTP → verified login; protected route redirects when logged out.
7. Admin route blocked for non-admin roles (403).
8. Reduced-motion preference disables heavy animation.
