# Authentication milestone

The initial account endpoints now use salted bcrypt password hashes, opaque random server-side sessions, SHA-256 token hashes in PostgreSQL, HttpOnly cookies, SameSite=Strict, Secure cookies in production, same-origin checks for mutations, and disabled-account checks. Registration never accepts a role field; new users are always PLAYER.

Not yet implemented: email verification delivery, password reset flow, MFA, login rate limiting at the edge, abuse monitoring, and account recovery. Do not expose public registration as production-ready until those controls are configured. Admin/owner accounts must be provisioned out-of-band and protected with MFA. Checkout must require a verified email and verified Minecraft UUID.
