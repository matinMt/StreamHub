# StreamHub backend setup

The site is static on GitHub Pages, so the browser must use only the Supabase **project URL** and **publishable/anon key**. Never put a `service_role` key, database password, or personal access token in this repository.

## 1. Create/configure the Supabase project

1. In Supabase, create a project if you have not already created one. Signing in to Supabase with GitHub alone does not create a database project.
2. Open **Project Settings → API** and copy the project URL and the publishable key (or legacy anon key).
3. Add those two public values to `js/backend-config.js` in the `supabaseUrl` and `supabaseAnonKey` fields. These values are safe to serve publicly because all table access is protected by the included RLS policies.
4. In **Authentication → URL Configuration**, set the site URL to `https://matinmt.github.io/StreamHub/` and add this redirect URL (the code now always uses the public site, never `localhost`):
   - `https://matinmt.github.io/StreamHub/**`
   If you prefer exact entries, add `/home.html` and `/login.html` under that same base path. The signup confirmation returns to `login.html?mode=signup-confirm`; Supabase matches redirect allowlist entries by URL/path, so the wildcard is the simplest option.
5. For GitHub sign-in, configure GitHub as an Auth provider in Supabase and use the callback URL shown by Supabase in the GitHub OAuth app settings. OAuth client secrets belong only in Supabase's provider settings.

## 2. Install the database schema

1. Open **SQL Editor** in the Supabase project.
2. Run the contents of `supabase/migrations/20261210000000_streamhub_core.sql` once.
3. Register `matinmt` using the email account that should own the site and verify the email if confirmation is enabled.
4. In SQL Editor, copy `supabase/owner-bootstrap.sql`, replace `REPLACE_WITH_OWNER_EMAIL` with the exact owner email, and run it once. The script refuses to replace a different existing owner.

The migration creates profiles, the existing eight streamer directory records, chat, follows, maintenance settings and moderation/report audit tables. The seeded channels are marked as **demo listings** and shown online with fluctuating sample viewer counts so the interface can be reviewed; they do not transmit live video. A configured Supabase directory is authoritative, so an empty database will correctly show the home-page no-streams state. It removes `matinmt` from the streamer directory; the owner is an account role instead. Video ingest/streaming is intentionally not included yet.

## 3. Verify and deploy

- Sign up or sign in at `https://matinmt.github.io/StreamHub/login.html`.
- Confirm the owner profile has role `owner` in `public.profiles` before opening the admin panel.
- Test account registration, sign-in, sign-out, public stream browsing, authenticated chat from two browsers, and the maintenance toggle.
- GitHub Pages publishes commits pushed to the configured branch. Keep secrets out of commits and GitHub Actions logs.

## Current behavior before configuration

Browsing the demo directory remains available. Login, shared chat, presence and admin actions stay disabled until a Supabase URL and public key are configured and the migration is applied. The app does not silently write chat messages to local storage. The login page and mobile sign-in links are available without Supabase, but authentication itself requires the project configuration above.
