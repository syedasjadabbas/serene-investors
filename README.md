# SERENE INVESTORS

Investor site for Serene Heights Group (Serene Heights Nathia Gali and Serene Heights Lahore, developed by DM Consortium). Real project data, payment plans in PKR, contacts and progress updates live in `src/global/data/serene.ts`.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis, Lucide React,
zod, Resend.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Structure

```
src/
  app/                          # routes only; one folder per feature
    layout.tsx  globals.css  not-found.tsx
    (home)/  (auth)/login  (auth)/signup     # route groups: no URL segment
    <feature>/
      page.tsx                  # thin: renders the feature's page component
      [slug]/page.tsx
      _components/              # UI used only by this feature (incl. <Feature>Page.tsx)
      _hooks/  _lib/            # feature-only hooks, content data and helpers
    api/<area>/<action>/route.ts  # one line: export const POST = <module route>
  global/                       # shared by two or more features
    api/
      client.ts                 # apiPost(): base path, JSON, unwraps { success, message, data }
      endpoints/<area>Api.ts    # one object per area, e.g. authApi.sendOtp()
      types/                    # response types
    components/ui|layout|sections
    hooks/  lib/  data/  types/  styles/
    providers/                  # AppProviders, LenisProvider
    stores/                     # cross-page client state (auth)
    constants/api.ts            # API paths
  server/                       # server-only code, never imported by components
    config/env.ts               # every env var, with safe defaults
    lib/                        # AppError, responses, zod validation, defineRoute, mailer, stores
    modules/<area>/
      <area>.routes.ts          # validator + controller -> route handler
      <area>.validators.ts      # zod schemas
      <area>.controller.ts      # thin: call service, wrap response
      <area>.service.ts         # all logic; throws AppError
```

Rules:

- Something used by one feature lives in that feature's `_components`, `_hooks` or `_lib`. When a
  second feature needs it, move it to `global/`.
- Same-feature imports are relative (`./_components/X`, `../_components/X`); everything else uses
  `@/global/...` or `@/server/...`.
- Components never call `fetch`; they call `global/api/endpoints/*`.
- API request flow: `route.ts` → `defineRoute` (zod validation + the one error handler) →
  controller → service. Every response is `{ success, message, data }`; errors are thrown as
  `AppError(status, message)`.
- Config comes only from `server/config/env.ts`.

## Inner page kit

Every inner page is built from `src/global/components/page/` so pages look like one site:

| Component | Use |
| --- | --- |
| `PageHero` | Top of every page; renders its only `h1`. `tone="light"` (centred title on paper) or `"dark"` (rounded panel, optional photo). `highlight` colours one word. |
| `PageSection` | A band with standard padding and a 1240px column. `tone` paper/white/dark, `width` narrow for reading, `pad` to join two bands. |
| `SectionHeading` | Eyebrow pill + `h2` + supporting text at the top of a section. |
| `Card`, `Eyebrow`, `Highlighted` | Rounded content card, small pill label, accent-word helper. |
| `StatCards` | Row of big-number cards. |
| `StepRow` | "Step 01" text beside an image or visual in one rounded card; alternate `reverse` and `tone`. |
| `FeatureCards` | Icon + title + text grid. |
| `FaqAccordion` | Accessible question list; answers glide open. |
| `CtaBand` | Closing call to action. `tone` forest (default), brand (green sign-up band) or white (large card with an inset image). |
| `PageHeader` | Plain 44px left-aligned title for list, tool and content pages. |
| `ProductHero` + `HeroCover` | Full-screen pinned hero for product pages; wrap the rest of the page in `HeroCover` so it slides up over it. |
| `StickySteps` | "Step 01…" texts scrolling beside a pinned image that cross-fades per step. |
| `FeatureCarousel` | Row of wide text-and-image cards paged with arrows. |
| `VideoExplainer` | Video or photo card beside rows that open on click. |

Every page ends with the newsletter card, added by the shell (`NewsletterCard`); pages don't render
their own. The Nathia Gali `PaymentPlanCalculator` lives in `global/components/sections`. Which
blocks each page type uses, and in what order, is in `docs/INNER-PAGE-PATTERNS.md`.

Old routes redirect permanently in `next.config.mjs`: `/funds` → `/smart-property`,
`/golden-visa` → `/resort`, `/rewards` → `/owner-benefits`, `/market-reports` → `/progress`.

Buttons that lead somewhere are `PillLink` (`global/components/ui`). Colours come from the `sx-*`
Tailwind tokens in `globals.css` (`sx-ink`, `sx-card`, `sx-paper`, `sx-brand`, `sx-mint`,
`sx-forest`, `sx-sand`); don't write hex values in components. `cn()` only joins strings, so don't
pass a class to override a conflicting one — add a prop instead.

## The Investing page of the Serene Heights Group site (`/invest`)

The site is built with `basePath: "/invest"`: it is the **Investing page** of the client's site plan,
served at **sereneheightsgroup.com/invest**, while staying its own repo and Vercel project (Next.js
Multi-Zones). The group site sends `/invest` and everything under it to this deployment
(`INVESTORS_ORIGIN` in the group site's Vercel settings). The exception is the plan's five guides
under `/invest` (how-it-works, earnings, buying-steps, risks-and-exit, compare), which stay with the
group site.

What follows from that:

- **Front page** (`src/app/(home)`):
  - It follows the plan's Hub page: opening with one button, Start here, Key facts, What you can check,
    Questions buyers ask, the price-list form, and the plan's onward links.
  - Wording and figures live in `_lib/hub.ts`.
  - The group site's `npm run check` compares them, and the menu and footer, with its own plan.
- **Menu and footer** (`src/global/data/groupNav.ts`):
  - They carry the client's investing menu and footer.
  - Their links are group-site paths, written as plain `<a>`, because `<Link>` would add `/invest` in front.
- **Pages that repeat a plan page redirect to it** (FAQ, progress, smart property, calculator, projects, resort,
  owner benefits, about, contact, journal, legal), listed in `next.config.mjs`.
  - This app keeps the home page, sign-in, sign-up, dashboard, get-started and glossary.
- **Base path:**
  - `<Link>`, the router and `_next` assets get the prefix automatically.
  - Plain `<img>` sources, plain internal `<a>` links and `fetch('/api/…')` go through `withBase()` in
    `src/global/lib/asset.ts`. Use it for any new root-relative path; the API client does this for you.
  - `PillLink` sends a full `/invest/…` path (a group-site guide) as a plain link.
  - On this app's own domain, `/` redirects to `/invest`.
  - Set `NEXT_PUBLIC_BASE_PATH=` (empty) to run at the root again.
- **Sign-in:** OTP sign-in emails need `RESEND_API_KEY` (see `.env.example`). Turn the demo codes off before
  launch with `OTP_DEMO_CODES=` (empty).

## Deploying (Vercel)

1. The Vercel project `serene-investors` builds this repo (Root Directory `.`, framework Next.js). Every push to
   `main` deploys it.
2. Environment variables (see `.env.example`):
   - `RESEND_API_KEY` and `MAIL_FROM`: needed for real sign-in emails.
   - `OTP_DEMO_CODES`: set it to an empty value in production. Otherwise the demo codes `123456` and `000000`
     sign anyone in.
   - Leave `NEXT_PUBLIC_BASE_PATH` unset, so the app runs at `/invest`.
3. The group site's Vercel project points `INVESTORS_ORIGIN` at this deployment's address, e.g.
   `https://serene-investors.vercel.app`.
4. When the base path or the pages under `/invest` change, deploy this app first and the group site second.
   Otherwise, for a few minutes the group site sends `/invest` to an address this app doesn't serve yet.

Live: **https://serene-heights-group.vercel.app/invest**. This app's own address only redirects to `/invest`.

## Docs

- `PRODUCT.md` - who it is for and what it claims
- `DESIGN.md` - tokens and visual rules
- `docs/SITE-PLAN.md` - reference analysis and implementation order

## Rule

Do not copy Stake branding, logo, proprietary copy, investment claims, or assets.
