# Boatshed Capital — Claude Code Guide

This is the website for Boatshed Capital, a specialist blue economy investment firm. It is a Next.js 15 App Router site with Keystatic CMS for content editing. All content is stored as YAML files directly in this Git repository. Deployments are automatic via Vercel on every push to `main`.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15, App Router, React 19 |
| CMS | Keystatic (GitHub storage mode) |
| Styling | Custom CSS — no Tailwind |
| Fonts | Inter (headlines) + Manrope (body) via `next/font/google` |
| Email | Resend |
| Deployment | Vercel, auto-deploys on push to `main` |
| Analytics | Vercel Analytics (`<Analytics />` in `app/layout.tsx`) |
| DNS | GoDaddy (apex A → Vercel; `www` redirects to apex in Vercel) |
| Images | Stored in `public/images/`, served at `/images/` |

---

## File map

```
keystatic.config.ts        ← CMS schema: every editable field is defined here
app/
  layout.tsx               ← Root layout: fonts, metadata, Vercel <Analytics />
  page.tsx                 ← Home page (server component, reads all content; coming-soon gate)
  globals.css              ← Full design system: tokens, typography, components
  keystatic/               ← Keystatic admin UI (/keystatic route)
  api/
    contact/route.ts       ← Contact form → Resend email
    keystatic/             ← Keystatic API route handler
components/
  sections/                ← One file per page section
    Hero.tsx
    What.tsx
    WhyStats.tsx
    WhyCapital.tsx
    Team.tsx
    Ventures.tsx
    Investors.tsx
    Contact.tsx
  RooflinePattern.tsx      ← SVG boatshed roofline decorative grid
  Nav.tsx / Footer.tsx     ← Site header and footer
  ComingSoon.tsx           ← Public holding page while the site is not live
  PreviewBar.tsx           ← Yellow bar shown to signed-in editors while not live
lib/
  editorAccess.ts          ← isEditor(): verifies the Keystatic login cookie with GitHub
content/
  settings.yaml            ← Go-live switch + coming-soon text
  hero.yaml                ← Editable content for each section
  what.yaml
  why-stats.yaml
  why-capital.yaml
  ventures-intro.yaml
  investors.yaml
  contact.yaml
  footer.yaml
  team/                    ← One YAML file per team member
    hamish-howard.yaml
    will-mckay.yaml
    domain-expertise.yaml
  ventures/                ← One YAML file per portfolio venture
    ocean-intelligence.yaml
public/images/             ← All images (committed to Git)
  logo-light.svg
  logo-dark.svg
  why-bg.jpg
  investors-bg.jpg
  contact-bg.jpg
  team/
  ventures/
```

---

## How content works

The CMS uses **Keystatic in GitHub storage mode**. When an editor saves a change in the `/keystatic` admin UI, Keystatic commits updated YAML files directly to the `main` branch of this repository. Vercel detects the commit and redeploys automatically — changes are live in ~30 seconds.

Content is read in `app/page.tsx` using `createReader` from `@keystatic/core/reader`. This runs at request time (server component, no database).

```typescript
// How page.tsx reads content — do not change the reader pattern
const reader = createReader(process.cwd(), keystaticConfig)
const hero = await reader.singletons.hero.read()
const team = await reader.collections.team.all()
```

---

## CMS structure

### Singletons (one-off page sections)
Each singleton maps to one YAML file and one section component.

| Key | Label in CMS | File | Component |
|---|---|---|---|
| `hero` | Hero — Who we are | `content/hero.yaml` | `Hero.tsx` |
| `what` | What we do | `content/what.yaml` | `What.tsx` |
| `whyStats` | Why — Blue economy stats | `content/why-stats.yaml` | `WhyStats.tsx` |
| `whyCapital` | Why — Specialist capital | `content/why-capital.yaml` | `WhyCapital.tsx` |
| `venturesIntro` | Ventures — intro | `content/ventures-intro.yaml` | *(inline in page)* |
| `investors` | Investors | `content/investors.yaml` | `Investors.tsx` |
| `contact` | Contact | `content/contact.yaml` | `Contact.tsx` |
| `footer` | Footer | `content/footer.yaml` | *(inline in page)* |
| `settings` | Site settings — Go live | `content/settings.yaml` | `ComingSoon.tsx` (see Coming-soon mode) |

### Collections (repeating items)
Each collection item is a separate YAML file in its subdirectory.

| Key | Label in CMS | Directory | Component |
|---|---|---|---|
| `team` | Team | `content/team/` | `Team.tsx` |
| `ventures` | Portfolio Ventures | `content/ventures/` | `Ventures.tsx` |

---

## Coming-soon mode (go-live switch)

`content/settings.yaml` (CMS: Settings → "Site settings — Go live") controls whether the site is public.

- `siteLive: false` → the public sees `components/ComingSoon.tsx` (marked `noindex`). Editors signed in to `/keystatic` see the full site with a yellow `PreviewBar` on top.
- `siteLive: true` → everyone sees the full site, and `/` is prerendered statically again.

How editors are recognised (`lib/editorAccess.ts`): Keystatic sets the `keystatic-gh-access-token` cookie on `/` at sign-in. The page checks that token against the GitHub API and requires `permissions.push` on the content repo; results are cached for 5 minutes. The token lasts ~8h and is renewed whenever the editor opens `/keystatic`.

`next.config.ts` includes `content/**` in the server bundle (`outputFileTracingIncludes`) because the page reads YAML at request time while hidden. Keep that if you move content.

---

## How to add a text field to an existing section

**Example: add a "subheadline" field to the Hero section.**

### Step 1 — Add the field to `keystatic.config.ts`

Find the `hero` singleton schema and add the new field:

```typescript
hero: singleton({
  label: 'Hero — Who we are',
  path: 'content/hero',
  schema: {
    eyebrowSection: fields.text({ label: 'Eyebrow: section label' }),
    // ... existing fields ...
    subheadline: fields.text({ label: 'Subheadline', multiline: true }), // ← add this
  },
}),
```

Available field types:
- `fields.text({ label, defaultValue?, multiline? })` — single or multi-line text
- `fields.image({ label, directory, publicPath })` — image upload
- `fields.checkbox({ label, defaultValue? })` — boolean toggle
- `fields.number({ label, defaultValue? })` — number
- `fields.array(fields.object({...}), { label, itemLabel })` — repeating items (like stats or pillars)

### Step 2 — Add the field to the YAML file

Open `content/hero.yaml` and add the new key with an initial value:

```yaml
subheadline: 'Investing in the future of the ocean.'
```

### Step 3 — Update the component interface and render it

In `components/sections/Hero.tsx`:

```typescript
interface HeroData {
  // ... existing fields ...
  subheadline: string // ← add to interface
}
```

Then render it in the JSX:
```tsx
{d.subheadline && <p className="ty-lead">{d.subheadline}</p>}
```

### Step 4 — Commit and push

```bash
git add keystatic.config.ts content/hero.yaml components/sections/Hero.tsx
git commit -m "feat: add subheadline field to hero section"
git push
```

Vercel deploys automatically. The new field appears in the CMS immediately.

---

## How to add a new team member

The fastest way is via the CMS at `/keystatic` → Collections → Team → New Entry.

To do it in code, create `content/team/firstname-lastname.yaml`:

```yaml
name: 'Jane Smith'
role: 'Investment Associate'
roleColor: '#ddf23c'
bio: 'Jane brings...'
photo: /images/team/jane-smith.jpg
photoPosition: center
isSpecialCard: false
cardTitle: ''
order: 4
```

Add the photo to `public/images/team/jane-smith.jpg`, commit everything, and push.

---

## How to add a new portfolio venture

Via CMS: `/keystatic` → Collections → Portfolio Ventures → New Entry.

In code, create `content/ventures/venture-name.yaml` following the pattern in `content/ventures/ocean-intelligence.yaml`.

---

## How to add a completely new section

This requires four changes:

1. **Define the singleton in `keystatic.config.ts`** — copy an existing singleton as a template, give it a new key and label, set `path: 'content/your-section'`

2. **Create the content file** — `content/your-section.yaml` with initial values matching the schema

3. **Create the component** — `components/sections/YourSection.tsx` following the pattern of existing sections (interface → default data → JSX)

4. **Wire it into `app/page.tsx`**:
   - Read the data: `const yourSection = await reader.singletons.yourSection.read()`
   - Import and render the component: `<YourSection data={yourSection as Loose} />`
   - Add it to the navigation in `keystatic.config.ts` under `ui.navigation`

---

## CSS design system

All styles live in `app/globals.css`. The design uses CSS custom properties (tokens) rather than utility classes.

### Typography classes
| Class | Use |
|---|---|
| `.ty-display` | Hero headline (large uppercase) |
| `.ty-quote` | Section statement headings |
| `.ty-spaced` | Wide-tracked uppercase heading |
| `.ty-lead` | Large intro paragraph |
| `.ty-body` | Standard body text |
| `.ty-small` | Small body text |
| `.ty-label` | Uppercase label/tag |

### Theme classes (applied to sections)
| Class | Background | Use |
|---|---|---|
| `.t-sail` | Sailcloth `#f2f0ea` | Light sections (default) |
| `.t-navy` | Hull navy `#11304a` | Dark sections (hero, investors) |
| `.t-anti` | Antifoul `#1c1e1f` | Near-black sections |

### Layout helpers
- `.wrap` — max-width container with side gutters
- `.sec` — section top/bottom padding
- `.bc-button--primary` / `.bc-button--secondary` — CTA buttons
- `.bc-eyebrow` — section/page label pair above headings

### Brand colours
```css
--hull-navy:  #11304a   /* dark navy */
--hi-vis:     #ddf23c   /* lime */
--antifoul:   #1c1e1f   /* near-black */
--galvanised: #8d9093   /* mid grey */
--sea-mist:   #a0b4c2   /* light blue-grey */
--sailcloth:  #f2f0ea   /* off-white */
```

---

## Environment variables

| Variable | Where set | Purpose |
|---|---|---|
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER` | Vercel | GitHub account that owns the repo |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_NAME` | Vercel | Repo name |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | Vercel | Slug of the Keystatic GitHub App |
| `KEYSTATIC_GITHUB_CLIENT_ID` | Vercel | GitHub App client ID |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | Vercel | GitHub App client secret |
| `KEYSTATIC_SECRET` | Vercel | Random 64-char hex string for cookie signing |
| `RESEND_API_KEY` | Vercel | Resend API key for contact form |
| `RESEND_FROM_EMAIL` | Vercel | Sender address (must be verified in Resend) |
| `CONTACT_EMAIL` | Vercel | Where contact form submissions are sent |

`NEXT_PUBLIC_` variables are baked into the client bundle at build time — after changing them, trigger a new deployment by pushing a commit.

---

## Deployment

- Push to `main` → Vercel builds and deploys automatically (~1–2 min)
- Keystatic CMS saves also push to `main` → same auto-deploy
- There is no staging environment; test locally with `npm run dev` before pushing

### Local development

```bash
npm install
npm run dev
```

For local CMS access, change `storage.kind` in `keystatic.config.ts` to `'local'` temporarily. Revert before pushing.

`npm run build` fails locally ("Missing required config in Keystatic API setup") unless `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET` and `KEYSTATIC_SECRET` are set. Placeholder values are fine for a build check. Next.js may also rewrite `tsconfig.json` and create `next-env.d.ts` during a build; don't commit those changes.

---

## CMS login

Navigate to `https://boatshedcapital.com/keystatic`. Sign in with a GitHub account that has write access to `SALT-Agency-dev/boatshed-capital`. To give a new editor access, add their GitHub username as a collaborator on the repo (Settings → Collaborators → Write access). They accept the invite while signed in to that account, then authorise the Keystatic app on first sign-in.

How sign-in works and what it depends on:

- Keystatic uses a **GitHub App** (client ID starts with `Iv`), not an OAuth App. The app is installed on this repo with Contents read/write.
- **The GitHub App must be public** (App settings → Advanced → Make public). While it's private ("Only on this account"), anyone other than the owning account gets a GitHub 404 at `github.com/login/oauth/authorize?...`. Making it public doesn't widen content access, which still needs the app installed on the repo plus a collaborator with write access.
- Keystatic builds the OAuth callback from the request's domain, so every domain used for `/keystatic` needs `https://<domain>/api/keystatic/github/oauth/callback` in the GitHub App's callback URLs. `www` redirects to the apex domain in Vercel, so it doesn't need an entry.
- Troubleshooting a 404:
  - On the GitHub authorize page: the app is private.
  - On a GitHub invite link: wrong GitHub account signed in.
  - "Not Found" inside Keystatic: signed in before accepting the invite, so sign out of Keystatic and sign in again.
  - On `boatshedcapital.com/keystatic` itself: DNS. GoDaddy's "WebsiteBuilder Site" A record must not exist.
