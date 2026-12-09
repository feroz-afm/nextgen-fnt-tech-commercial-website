# Security policy

## Reporting a problem

If you find a security issue in this website, please do not open a public issue.
Send a private message to our [Facebook page](https://www.facebook.com/profile.php?id=61597350741435) or email the address listed on the site's contact page, with:

- what you found and where (page or URL)
- steps to reproduce it
- what an attacker could do with it

We will reply as soon as we can and fix confirmed issues quickly.

## What the site already does

- Admin login uses a signed, HTTP-only session cookie and is rate limited (5 attempts per 15 minutes).
- Every admin page and server action checks the session.
- Prices, add-ons and stock are recalculated on the server at checkout.
- Orders can only be viewed with both the order code and the matching phone number.
- Forms are validated on the server and include spam honeypots.
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`.

More detail: [docs/security.md](docs/security.md).
