# Farland Network

Premium Minecraft Java Survival SMP website for **play.farland.in**.

## Repository status

This repository contains the Next.js application, responsive Farland storefront, player account pages, Prisma schema, manual UPI order-review flow, admin payment-review screen, live server-status endpoint, event pages and the official Farland brand artwork.

**This is not yet a production-ready payment-and-delivery service.** A successful build does not provision external services or verify real payments. Do not enable customer sales until the deployment checklist below is completed and tested against real staging services.

## Local development

Requirements: Node.js 20.9+, npm and PostgreSQL.

```bash
npm install
cp .env.example .env.local
# Set DATABASE_URL and AUTH_SECRET in .env.local
npx prisma db push
npm run db:seed
npm run dev
```

Production build: `npm run build`. Database client generation runs during install.

## Included

- Official Farland purple crowned-F brand artwork at `public/farland-logo.webp`.
- Homepage, product catalogue, cart UI, owner showcase, rules, FAQ, support, about and events pages.
- Login, registration, player dashboard and admin payment-review page.
- PostgreSQL/Prisma data model for users, linked Minecraft accounts, products, orders, payments, delivery jobs, wallet ledger, wishlist, coupons, referrals, tickets, notifications, achievements, events, statistics and audit logs.
- Manual UPI QR generation for `dipayan17@fam`, order reference submission and staff review.
- External Minecraft server status lookup for `play.farland.in`.
- Basic security headers, same-origin mutation checks, server-side role checks, HttpOnly session cookies and hashed session tokens.

## Required before production launch

1. Provision managed PostgreSQL, apply reviewed Prisma migrations and run backup/restore tests.
2. Configure a real email provider and implement verified email links, expiry, replay prevention and password reset.
3. Implement verified Minecraft UUID ownership challenge via the server plugin. Never trust a username alone.
4. Add distributed rate limiting, login abuse controls, MFA for staff, session revocation and security monitoring.
5. Add private payment-evidence upload with content validation, malware scanning and access-controlled retrieval.
6. Connect a Discord bot to create payment-review tickets and notify the buyer after staff decisions.
7. Verify UPI settlement against the receiving account or integrate a gateway with signed webhook verification.
8. Build and test the Minecraft plugin bridge, authenticated delivery worker, retries and idempotency against a staging server.
9. Finish admin CRUD for products, coupons, events, announcements, players and reports.
10. Test refunds, disputes, failed deliveries, account recovery, privacy requests, accessibility, mobile layouts and load/security testing.
11. Configure DNS/TLS and production environment secrets in the hosting provider. Never commit secrets.

## Environment

See `.env.example`. Keep all secret values in the hosting provider's secret manager. Rotate any credential that has been exposed.

- Server: `play.farland.in`
- Discord: https://discord.gg/y8rv6vAqJY
- UPI ID: `dipayan17@fam`
- Owners: Dipayan Roy (`Brutal_XD`) and Yashraj Agarwal (`phoeeniix`)

Minecraft skin heads are fetched from the public mc-heads avatar service using the supplied in-game names. Confirm the matching UUIDs in the Minecraft profile service before presenting the accounts as verified.

## Security statement

No application can be guaranteed to have zero vulnerabilities. Security requires independent review, continuous dependency updates, monitoring, backups, least-privilege credentials and ongoing testing. The current code is a development foundation and must not be represented as independently security-audited.
