# Boatshed Capital

Website for Boatshed Capital: Next.js 15 (App Router) with Keystatic CMS, hosted on Vercel.

- Live site: https://boatshedcapital.com (www redirects here)
- CMS: https://boatshedcapital.com/keystatic
- Repo: `SALT-Agency-dev/boatshed-capital`. Every push to `main` deploys to production, including saves from the CMS.

For a full guide to the code, content model and design system, see [CLAUDE.md](CLAUDE.md).

---

## How the setup fits together

| Piece | Where | Notes |
|---|---|---|
| Code + content | GitHub `SALT-Agency-dev/boatshed-capital` | Content is YAML in `content/`, images in `public/images/` |
| Hosting | Vercel project connected to this repo | Auto-deploys on push to `main` |
| Domain DNS | GoDaddy | A `@` → Vercel; `www` → redirect to apex in Vercel |
| CMS login | GitHub App (Keystatic) | Must be **public**, see below |
| Contact form email | Resend | Sending domain must be verified |
| Analytics | Vercel Analytics | `<Analytics />` in `app/layout.tsx`; enable it in the Vercel project |

---

## Setup checklist (new environment)

### 1. GitHub App for Keystatic

Keystatic signs editors in through a **GitHub App** (client IDs start with `Iv`), not an OAuth App.

Under the owning account: **Settings → Developer settings → GitHub Apps → New GitHub App** (or reuse the existing Keystatic app):

- **Callback URLs**, one per domain people sign in on:
  ```
  https://boatshedcapital.com/api/keystatic/github/oauth/callback
  https://<your-project>.vercel.app/api/keystatic/github/oauth/callback
  http://localhost:3000/api/keystatic/github/oauth/callback
  ```
  Keystatic builds the callback from the domain the editor is on, so every domain used for `/keystatic` needs its own entry. `www` redirects to the apex domain, so it doesn't need one.
- **Repository permissions:** Contents → Read and write; Metadata → Read.
- **Install** the app on the `boatshed-capital` repo.
- **Make the app public:** App settings → Advanced → Danger zone → **Make public**.

> ⚠️ If the app is left as "Only on this account", only the owning account can sign in. Everyone else gets a **GitHub 404 page** at `github.com/login/oauth/authorize?...`. Making it public only lets other users *sign in*. What they can edit is still limited to repos the app is installed on where they have write access.

Copy the app's **Client ID**, generate a **Client Secret**, and note its **slug** (the name in `github.com/apps/<slug>`).

### 2. Environment variables (Vercel → Settings → Environment Variables)

See [`.env.example`](.env.example) for the full list:

| Variable | Value |
|---|---|
| `KEYSTATIC_GITHUB_CLIENT_ID` | GitHub App client ID |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | GitHub App client secret |
| `KEYSTATIC_SECRET` | `openssl rand -hex 32` |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER` | `SALT-Agency-dev` |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_NAME` | `boatshed-capital` |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | GitHub App slug |
| `RESEND_API_KEY` | From resend.com |
| `RESEND_FROM_EMAIL` | Address on a Resend-verified domain |
| `CONTACT_EMAIL` | Where contact form submissions go |

`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.

### 3. Domain (GoDaddy DNS + Vercel)

1. In Vercel → Settings → Domains, add `boatshedcapital.com` and `www.boatshedcapital.com`. Set `www` to **Redirect to boatshedcapital.com (308)**.
2. In GoDaddy DNS, the apex A record (`@`) must point **only** at Vercel's IP, as shown in Vercel's domain settings.
3. **Delete GoDaddy's "WebsiteBuilder Site" A record** if it exists, and unpublish or disconnect any GoDaddy Website Builder site on the domain. Left in place, it sends some visitors to GoDaddy, where every page returns a 404.
4. Don't touch the MX, Google TXT, DKIM (`google._domainkey`) or `_dmarc` records. They run the company's Google Workspace email.

Vercel issues the HTTPS certificates automatically a few minutes after DNS is correct.

### 4. Resend (contact form)

1. In Resend, add `boatshedcapital.com` as a sending domain.
2. Add the DNS records Resend gives you in GoDaddy. They're separate from the Google email records, so leave those alone.
3. Set `RESEND_FROM_EMAIL` to an address on that domain, then send a test message through the form.

### 5. Add a CMS editor

1. The editor needs a GitHub account.
2. Repo → Settings → Collaborators → add their username with **Write** access.
3. They accept the invite (by email, or at `github.com/SALT-Agency-dev/boatshed-capital/invitations`) while signed in to **that** GitHub account.
4. They go to `https://boatshedcapital.com/keystatic` → Sign in with GitHub → **Authorize** the Keystatic app the first time.

**If an editor gets a 404:**
- On `github.com/login/oauth/authorize?...`: the GitHub App is private. Make it public (step 1).
- On a GitHub invite link: they're signed in to a different GitHub account than the one invited.
- "Not Found" inside Keystatic: they signed in before accepting the invite. Sign out of Keystatic and sign in again.
- On `boatshedcapital.com/keystatic` itself: check DNS (step 3).

---

## Coming-soon mode (launching the site)

Until launch, the public sees a holding page and editors see the real site.

- **Keystatic → Settings → Site settings — Go live → "Site is live"** controls it.
- Unticked: visitors see the coming-soon page, which search engines are told not to index. Editors signed in to `/keystatic` can open `boatshedcapital.com` in another tab to see the full site with a yellow **Preview** bar.
- Ticked and saved: the full site is public about a minute later.

Each CMS save is a commit plus a Vercel deploy, so changes show up on the site after about a minute.

---

## Content editing

| Section | CMS path |
|---|---|
| Hero (Who we are) | Pages → Hero |
| What we do + four pillars | Pages → What we do |
| Why stats (ocean economy numbers) | Pages → Why — Blue economy stats |
| Why specialist capital + mismatches | Pages → Why — Specialist capital |
| Ventures intro + investment criteria | Pages → Ventures — intro |
| Investors + fund cards | Pages → Investors |
| Contact info + form | Pages → Contact |
| Footer + legal disclaimers | Pages → Footer |
| Team members | Collections → Team |
| Portfolio ventures | Collections → Portfolio Ventures |
| Go-live switch + coming-soon text | Settings → Site settings — Go live |

---

## Local development

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

- To edit content locally without GitHub, temporarily set `storage.kind` to `'local'` in `keystatic.config.ts`, and revert it before pushing.
- `npm run build` needs the three `KEYSTATIC_*` secrets set, even as placeholders, or the build fails while collecting page data.

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19
- **CMS:** Keystatic (GitHub storage mode)
- **Email:** Resend
- **Hosting:** Vercel (+ Vercel Analytics)
- **Fonts:** Inter + Manrope via `next/font/google`
