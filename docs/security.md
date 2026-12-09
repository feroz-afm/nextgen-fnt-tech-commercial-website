# Security

## Admin access

- One admin password (`ADMIN_PASSWORD`), compared in constant time.
- After sign-in, the server sets a signed, HTTP-only, same-site cookie (7 days), signed with `AUTH_SECRET`.
- Login is limited to 5 failed attempts per 15 minutes per IP address.
- The admin layout and **every** admin server action check the session (`requireAdmin` / `adminDb` in `src/lib`).
- Admin, checkout and order pages are excluded from search engines.

**Do:** use a long, unique password; keep `AUTH_SECRET` secret; change both if someone leaves the team.

## Orders and prices

- The server reloads products from the database and recalculates every price, including add-ons, at checkout.
- Colours and add-ons are checked against the allowed list for that robot. A tampered cart is rejected.
- Stock is checked per product and reduced in the same transaction as the order.
- An order page only opens with the order code **and** the matching phone number.

## Forms

- All input is validated on the server with Zod (lengths, email and phone formats).
- Contact and newsletter forms include a hidden honeypot field that bots fill in and people don't.
- React escapes all text, so customer input cannot inject HTML.

## Headers

`next.config.ts` sends `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and `X-Frame-Options: SAMEORIGIN`, and hides the `X-Powered-By` header.

## Your checklist

- [ ] Strong `ADMIN_PASSWORD` and random `AUTH_SECRET` in production
- [ ] HTTPS on your domain (automatic on Vercel)
- [ ] Database backups turned on
- [ ] `.env` never committed (it is in `.gitignore`)

## Possible next steps

- Separate admin accounts per staff member, with roles.
- Two-factor login for admins.
- A shared rate limiter (for example Redis) if you run several servers.

Report problems privately: see [SECURITY.md](../SECURITY.md).
