# Farland Network
Premium Minecraft Java Survival SMP platform for play.farland.in.

## Current milestone
Initial Next.js 15 + TypeScript + Tailwind foundation. The storefront UI, catalogue seed data, owner showcase, Discord link, server IP copy action and local cart are being added in this phase. This is not yet a production payment or account system. Checkout must remain disabled until backend payment verification and Minecraft delivery are configured.

## Local setup
- Node.js 20.9+
- npm install
- cp .env.example .env.local
- npm run dev

## Security and payment boundaries
A static UPI QR cannot confirm settlement. Manual submissions must remain pending until an admin independently verifies the transaction. A screenshot is evidence, not proof of payment. Approvals must be audited and trigger one idempotent delivery job only. Never fulfill from a browser success callback.
No client-side admin authorization. Use deny-by-default RBAC, ownership checks, secure HttpOnly cookies, CSRF protection, input validation, rate limits, Argon2id password hashing, private proof uploads, immutable audit logs and secret-manager environment variables. Never store Microsoft credentials. No system can promise zero vulnerabilities; ongoing security testing is required.

## Configuration
- Server: play.farland.in
- Discord: https://discord.gg/y8rv6vAqJY
- UPI ID: dipayan17@fam
- Owners: Dipayan Roy (Brutal_XD), Yashraj Agarwal (phoeeniix)

Minecraft avatar heads use mc-heads.net from supplied in-game names and must be confirmed against official UUID/skin profiles before claiming verified ownership.

## Planned integrations
PostgreSQL + Prisma, secure authentication, Minecraft UUID linking, admin RBAC/MFA, UPI manual review, optional Razorpay verified webhooks, Discord ticket bot, signed Minecraft bridge, delivery queue, notifications, wallet ledger, wishlist, gifting, referrals, coupons, achievements, public profiles, stats, events and maintenance mode.