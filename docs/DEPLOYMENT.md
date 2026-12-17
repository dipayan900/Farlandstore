# Deployment checklist

1. Provision PostgreSQL with TLS and automated backups.
2. Set DATABASE_URL, a random 32+ byte AUTH_SECRET, and UPI_ID in the hosting provider secret manager.
3. For the initial schema bootstrap, run npm run db:push against the provisioned database. Before routine production releases, create and commit reviewed Prisma migration SQL, then use npx prisma migrate deploy.
4. Configure the Minecraft plugin bridge and Discord bot only after their server-side secrets are provisioned.
5. Configure private object storage for payment evidence. Never store uploaded proofs in public web assets.
6. Configure a custom domain and HTTPS, security headers, CSP, rate limits and monitoring.
7. Create the first OWNER through a one-time secure bootstrap process; never ship a default admin password.
8. Run dependency, secret, static-analysis, authorization and payment-webhook tests before opening checkout.
9. Test payment reconciliation and duplicate-delivery recovery in staging.
10. Verify restore-from-backup and incident-response procedures.

The repository does not contain production credentials. A live payment gateway, database, Discord bot, or Minecraft bridge cannot work until those external services are provisioned and configured.
