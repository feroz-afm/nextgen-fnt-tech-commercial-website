# Contact form

The contact page (`/contact`) has a form with name, email, subject and message.

## How it works

1. The form posts to a server action (`src/app/contact/actions.ts`).
2. Fields are checked with Zod (`contactSchema` in `src/lib/validation.ts`). A hidden honeypot field stops simple spam bots.
3. The message is saved in the `messages` table.
4. It appears in **Admin → Messages**, with a "Reply by email" link that opens your mail app with the subject filled in.

**No email is sent automatically.** Check the admin inbox for new messages.

## When there is no database

If `DATABASE_URL` is not set, the page shows a note that the form is not connected yet and asks visitors to email **nextgenfnt@gmail.com**. Submitting the form returns the same message; nothing is silently lost.

## Connect the form

1. Create a PostgreSQL database (for example Neon: Vercel → Storage → Create → Neon).
2. Add `DATABASE_URL` to the Vercel environment variables (Neon adds it for you).
3. Add `ADMIN_PASSWORD` and `AUTH_SECRET` so you can open the admin inbox.
4. Redeploy. The build creates the tables.

## Optional: email notifications

To also get an email for each message, add an email service such as Resend:

1. Create an account and an API key, verify the sending domain.
2. `npm install resend` and add `RESEND_API_KEY` to the environment variables.
3. In `sendMessage`, after the database insert, send an email to `site.contact.email` with the name, email, subject and message.

Until this is done, the website only promises that the message was received, not that an email was sent.
