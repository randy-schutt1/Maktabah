# Maktabah — Authentication & Email Setup

Everything in this folder is **operator runbook material** — the code in the
repo handles auth correctly, but a human still has to do the dashboard /
DNS / SMTP work that can't be automated. This file is the source of truth
for those steps.

Domain in use: **`1maktabah.com`** (chosen 2026-05-26).
Production site: `https://maktabah-theta.vercel.app`.
Supabase project ref: `brriajiqqbzyqjkxtotq` (org "Personal Projects").

---

## 1. Set the Site URL + redirect allow-list

Supabase Dashboard → **Authentication → URL Configuration**:

| Field | Value |
|---|---|
| Site URL | `https://maktabah-theta.vercel.app` |
| Additional Redirect URLs | `https://maktabah-theta.vercel.app/**`<br>`http://localhost:4400/**` |

Both wildcard patterns are required — Supabase only redirects to URLs that
match the list, and our `emailRedirectTo` is `/auth/callback?next=...`.

Once you wire up a custom domain (e.g. `app.1maktabah.com`), add it to both
the Site URL and the Redirect URLs list.

Also set this in **Vercel → Project → Settings → Environment Variables**
(Production *and* Preview):

```
NEXT_PUBLIC_SITE_URL=https://maktabah-theta.vercel.app
```

The signup, password-reset, and OAuth flows all read this to build
absolute redirect URLs. Without it, Supabase falls back to the Site URL
configured in the dashboard — which works for prod, but breaks local dev
that lands on `localhost:4400`.

---

## 2. Branded email templates

Five HTML files in this folder, one per Supabase auth email. Subjects and
the dashboard tab each one goes into:

| File | Dashboard tab | Subject |
|---|---|---|
| `confirm-signup.html` | Confirm signup | `Confirm your Maktabah account` |
| `recovery.html` | Reset password | `Reset your Maktabah password` |
| `magic-link.html` | Magic Link | `Your Maktabah sign-in link` |
| `change-email.html` | Change Email Address | `Confirm your new Maktabah email` |
| `invite.html` | Invite user | `You've been invited to Maktabah` |

**To install each one:**

1. Open Supabase Dashboard → **Authentication → Emails**.
2. Pick the tab in the table above.
3. Copy the **Subject** field from the table above into the `Subject heading` field.
4. Copy the **entire** `.html` file contents into the `Message body (HTML)` editor.
5. Hit **Save changes**.
6. Repeat for the other four.

Each template links the user back through our own `/auth/callback`
endpoint, which calls `verifyOtp({ token_hash, type })` and then routes
based on `type`:

| Type | Where the user lands |
|---|---|
| `signup` / `invite` | `/welcome` (then on to `next` once they click) |
| `recovery` | `/reset-password` (set a new password) |
| `magiclink` | `next` (defaults to `/`) |
| `email_change` | `/profile` |

> **Note on Magic Link.** Magic-link sign-in is intentionally not exposed
> in the UI (product decision). The template is branded anyway so that
> the email looks right if anyone enables it from the dashboard later.

### Style guarantees

- Tested-style HTML (table layout, no external CSS, no web fonts) — renders
  in Gmail, Apple Mail, Outlook 365 + Outlook for Windows.
- Palette: forest `#1b4332` header band, cream `#f5efe4` body bg, paper
  `#fbf7ee` footer, gold `#b88a3e` for the salutation eyebrow.
- Heading font: Georgia (closest universal serif to Cormorant Garamond).
- Body font: Helvetica/Arial.
- Logo: text wordmark (no image hosting required). Replace later if you
  generate a PNG and upload it to Supabase Storage / Vercel `public/`.

---

## 3. Custom SMTP via Resend

By default Supabase sends from `noreply@mail.app.supabase.io` — that has
to go. We use **Resend** because the DX and DNS verification are easiest,
and the free tier (3,000 emails / month) covers Maktabah's launch volume.

### A. Verify the sending domain in Resend

1. Sign up at <https://resend.com/signup>.
2. **Resend Dashboard → Domains → Add Domain** → enter `1maktabah.com`.
3. Resend gives you DNS records (one SPF `TXT`, three DKIM `CNAME`s,
   and an optional DMARC `TXT`). Add them at the registrar where
   `1maktabah.com`'s DNS lives.
4. Wait for verification (usually a few minutes; up to 24 hours).
5. Once verified, you can send from any address `*@1maktabah.com`.

### B. Mint SMTP credentials

In Resend Dashboard → **API Keys → Create API Key** → name it
"Maktabah / Supabase SMTP" → choose **Full access** (or `Sending access`
restricted to `1maktabah.com`). Save the `re_…` key somewhere safe.

Resend's SMTP server:

```
Host:     smtp.resend.com
Port:     465       (TLS)   — or 587 (STARTTLS)
Username: resend
Password: <the API key you just minted>
```

### C. Configure Supabase to use Resend

Supabase Dashboard → **Project Settings → Auth → SMTP Settings** →
**Enable Custom SMTP** → fill in:

| Field | Value |
|---|---|
| Sender email | `team@1maktabah.com` |
| Sender name | `Maktabah` |
| Host | `smtp.resend.com` |
| Port | `465` |
| Minimum interval between emails | `10` (seconds) |
| Username | `resend` |
| Password | the API key from step B |

Hit **Save**. Supabase will route every auth email through Resend, so the
"From" header is `Maktabah <team@1maktabah.com>` and the templates above
render properly. Verify by signing up with a fresh address — the email
should arrive **from `team@1maktabah.com`**, not from
`mail.app.supabase.io`.

> If you'd rather use a different mailbox prefix
> (`noreply@1maktabah.com`, `salaam@1maktabah.com`, etc.), just change
> the **Sender email** field — Resend authenticates the whole domain.

### D. Don't forget DMARC

Resend's setup wizard recommends a `_dmarc.1maktabah.com` `TXT` record:

```
v=DMARC1; p=none; rua=mailto:dmarc@1maktabah.com;
```

`p=none` is "monitor only". Start there. Tighten to `p=quarantine` then
`p=reject` after you've seen at least a week of clean reports.

---

## 4. Google + Apple OAuth

The app code is wired up correctly (`signInWithGoogle`, `signInWithApple`
in `src/lib/user-auth-actions.ts`); both buttons appear on
`/signin` and `/signup`. They will 500 (or show a friendly error redirect)
until the providers are enabled in the Supabase Dashboard.

### Google

1. Go to <https://console.cloud.google.com/apis/credentials>.
2. Create OAuth client ID → Application type **Web application**.
3. **Authorized redirect URIs**:
   ```
   https://brriajiqqbzyqjkxtotq.supabase.co/auth/v1/callback
   ```
   (Supabase is the one that talks to Google, then redirects to *our*
   `/auth/callback`. Don't put the Maktabah URL here.)
4. Save the **Client ID** and **Client Secret**.
5. In Supabase Dashboard → **Authentication → Providers → Google** →
   toggle on, paste Client ID + Secret, save.

### Apple

1. Apple Developer account required ($99/yr).
2. <https://developer.apple.com/account/resources/identifiers/list/serviceId>
   → register a new **Services ID** (e.g. `com.maktabah.signin`).
3. Enable **Sign In with Apple**. Configure:
   - **Primary App ID**: your existing app ID, or create one.
   - **Domains**: `brriajiqqbzyqjkxtotq.supabase.co`
   - **Return URLs**:
     ```
     https://brriajiqqbzyqjkxtotq.supabase.co/auth/v1/callback
     ```
4. Generate a **Sign in with Apple key** (private `.p8`). Save the Key ID
   and the Team ID.
5. Supabase Dashboard → **Authentication → Providers → Apple** → toggle on:
   - **Services ID**: `com.maktabah.signin`
   - **Team ID**: from the Apple Developer portal
   - **Key ID**: the one you generated
   - **Private key**: paste the `.p8` contents

Once both are saved, the OAuth buttons on `/signin` and `/signup` will
work end-to-end. The callback handler (`src/app/auth/callback/route.ts`)
already exchanges the code for a session and routes the user back to
`next`.

---

## 5. Smoke-test checklist

Run these against the live production deployment **after** the steps
above are done:

- [ ] Sign up with a fresh `+test@gmail.com` alias → confirmation email
      arrives **from `team@1maktabah.com`**, with the branded HTML.
- [ ] Click the confirmation link → land on `/welcome`, see the
      "As-salāmu ʿalaykum, Welcome to Maktabah" splash.
- [ ] Sign out via the header menu.
- [ ] Sign back in.
- [ ] Use `/forgot-password` → email arrives, click → land on
      `/reset-password`, set a new password, sign back in.
- [ ] Try signing up with the same email twice → see the
      "An account with that email already exists" redirect.
- [ ] Sign in with wrong password → friendly inline error.
- [ ] Sign in before confirming a new account → friendly "please
      confirm your email" error.
- [ ] Click **Continue with Google** → end up signed in (after provider
      setup).
- [ ] Click **Continue with Apple** → end up signed in (after provider
      setup).

If anything fails, the most likely causes are:

1. `NEXT_PUBLIC_SITE_URL` missing in Vercel → links in emails go nowhere.
2. Redirect URL allow-list in Supabase doesn't include the URL the email
   is trying to redirect to → Supabase silently refuses.
3. SMTP creds wrong → Supabase falls back to its built-in sender, so
   emails arrive from `mail.app.supabase.io`. Re-check the password
   field in the SMTP settings.
