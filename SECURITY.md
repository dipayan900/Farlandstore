# Security policy

## Reporting
Do not publish exploitable details in public issues. Contact the site owner privately and include a concise reproduction, affected route, and impact. Do not test against real player accounts or production payment systems without explicit authorization.

## Required controls before launch
- Server-side authentication and deny-by-default authorization for every protected operation.
- Separate admin roles, least privilege, MFA for privileged accounts, secure one-time admin bootstrap, and immutable audit records.
- Session rotation, secure HttpOnly cookies, CSRF protection, login throttling, rate limiting and account recovery protections.
- Schema validation, output encoding, parameterized database access and safe error responses.
- Private object storage for payment proofs; validate size, extension, MIME and file signature; malware scanning; short-lived signed access URLs.
- Payment provider signature/webhook verification, replay protection, idempotency and reconciliation.
- HMAC-authenticated Minecraft bridge, UUID-bound rewards, delivery queue retries and duplicate protection.
- Dependency scanning, secret scanning, security headers/CSP, backup restoration tests and periodic independent review.

No security checklist guarantees that a system has no vulnerabilities. Production readiness requires testing and ongoing maintenance.
