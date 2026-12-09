# Boatshed Capital

Next.js site with Keystatic CMS, hosted on Vercel.

## Setup checklist

### 1. Create the GitHub repository

```bash
gh repo create saltagency/boatshed-capital --private --source=. --push
```

Or create it at github.com/organizations/saltagency → New repository → `boatshed-capital`

### 2. Create a GitHub OAuth App

Go to: **github.com/settings/applications/new** (or under the saltagency org settings)

| Field | Value |
|---|---|
| Application name | Boatshed Capital CMS |
| Homepage URL | `https://boatshedcapital.com` |
| Callback URL | `https://boatshedcapital.com/api/keystatic/github/oauth/callback` |

For local dev, also add: `http://localhost:3000/api/keystatic/github/oauth/callback`

Copy the **Client ID** and generate a **Client Secret**.

### 3. Set environment variables

Copy `.env.example` → `.env.local` and fill in:

```bash
KEYSTATIC_GITHUB_CLIENT_ID=     # from GitHub OAuth App
KEYSTATIC_GITHUB_CLIENT_SECRET= # from GitHub OAuth App
KEYSTATIC_SECRET=               # run: openssl rand -hex 32
RESEND_API_KEY=                 # from resend.com
```

### 4. Add the client as a CMS editor

The client needs a GitHub account. Once they have one:

1. Go to github.com/saltagency/boatshed-capital → Settings → Collaborators
2. Add their GitHub username with **Write** access
3. They'll receive an invite email

They can then log into the CMS at `https://boatshedcapital.com/keystatic` using their GitHub account.

### 5. Deploy to Vercel

```bash
vercel --yes
```

Or connect via vercel.com → New Project → Import from GitHub → `saltagency/boatshed-capital`

Add all env vars from `.env.example` in the Vercel project settings, then:

1. Add the custom domain `boatshedcapital.com` in Vercel → Settings → Domains
2. Update DNS at your registrar to point to Vercel

### 6. Resend domain verification

1. Log into the saltagency Resend account
2. Add `boatshedcapital.com` as a sending domain
3. Add the DNS records Resend provides
4. Update `RESEND_FROM_EMAIL` to `website@boatshedcapital.com` (or whichever address you verified)

## Local development

```bash
npm install
cp .env.example .env.local
# fill in env vars
npm run dev
```

CMS admin: http://localhost:3000/keystatic

## Content editing

All content is editable via the Keystatic CMS at `/keystatic`:

| Section | CMS path |
|---|---|
| Hero (Who we are) | Pages → Hero |
| What we do + four pillars | Pages → What we do |
| Why stats (ocean economy numbers) | Pages → Why — Blue economy stats |
| Why specialist capital + mismatches | Pages → Why — Specialist capital |
| Ventures intro + investment criteria | Pages → Ventures — Section intro |
| Investors + fund cards | Pages → Investors |
| Contact info + form | Pages → Contact |
| Footer + legal disclaimers | Pages → Footer |
| Team members | Collections → Team |
| Portfolio ventures | Collections → Portfolio Ventures |

Images are stored directly in the Git repo under `public/images/`.

## Tech stack

- **Framework**: Next.js 15 (App Router)
- **CMS**: Keystatic (GitHub storage mode)
- **Email**: Resend
- **Hosting**: Vercel
- **Fonts**: Inter + Manrope via Google Fonts
