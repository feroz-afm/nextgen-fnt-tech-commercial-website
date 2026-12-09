# Troubleshooting

### "DATABASE_URL is not set"
Copy `.env.example` to `.env`, add your PostgreSQL URL and restart `npm run dev`.

### "AUTH_SECRET must be set…"
Set `AUTH_SECRET` to a random string of at least 32 characters (`openssl rand -base64 32`).

### Checkout says "Ordering is not available yet"
The database is not configured, or the tables don't exist. Run `npm run db:push`.

### A new table or column is missing (for example newsletter signup fails)
The database is behind the code. Run `npm run db:push` against that database.

### The configurator shows "Request a quote" instead of Buy
The robot's linked product is missing, hidden, out of stock or has no price. Check admin → Products for the slugs `robotics-starter-kit`, `ai-vision-module` and `line-follower-car`.

### The 3D scene is blank
- The browser or device has WebGL turned off. Try another browser, or enable hardware acceleration in browser settings.
- Look for errors in the browser console (F12).

### The site feels slow on an old phone
Visitors can turn on "reduce motion" in their phone settings; the site then stops animations. You can also lower the background `count` and `linkDist` (see [animated-background.md](animated-background.md)).

### Can't sign in to admin
- Check `ADMIN_PASSWORD` on the server (no extra spaces).
- After 5 wrong attempts, wait 15 minutes.
- If `AUTH_SECRET` changed, sign in again.

### WhatsApp button doesn't appear
Set `NEXT_PUBLIC_WHATSAPP` to digits only with the country code (for example `8801XXXXXXXXX`) and redeploy.

### Changes to `.env` don't show on the live site
Redeploy: `NEXT_PUBLIC_` values are built into the pages.
