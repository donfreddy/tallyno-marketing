# Tallyno marketing site

The public site of [Tallyno](https://tallyno.com): the app to run your tontine (njangi) and your shared expenses. It also serves the download page, the invite page opened by `tallyno.com/join/<token>` links, the legal pages and the App Links files.

Static site: Astro 7, Tailwind CSS 4, no client framework, no cookie banner, hosted on Vercel.

## Commands

Node 22.12 or later, pnpm 10.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # type and template checks
pnpm build     # static output in dist/
pnpm preview   # serves dist/ (vercel.json redirects and rewrites do not apply here)
pnpm og        # renders og/*.html to public/og-*.jpg with headless Chrome
```

## Where things live

- `src/config.ts`: the only place for the site address, the store links and whether each store is open, the Android beta file, the support contact and the pricing figures quoted in the terms.
- `src/i18n.ts`: the two languages. French at the root, English under `/en/` with English slugs.
- `src/views/`: the home, download, invite and 404 pages, each shared by both languages. `src/pages/` maps routes to them and holds the legal pages, one file per language.
- `src/components/`: the home page blocks and shared pieces (header, footer, store buttons).
- `public/.well-known/`: `assetlinks.json` and `apple-app-site-association`, so invite links open the app.
- `astro.config.mjs`: old routes redirected (`/privacy`, `/terms`, `/download`, `/pricing`, `/tarifs`) and the sitemap filter.
- `vercel.json`: language redirect of `/`, the short links `/wa` and `/recap` (to `/?via=wa`, `/?via=recap`), and the rewrite of `/join/<token>` (with or without a final `/`) to the invite page.
- `src/components/Analytics.astro`: page views and taps sent to PostHog, see below.

## Analytics

Our own small script, no PostHog library: page views and taps on elements marked `data-track="<event>"` (with `data-pos` for where, `data-target` for what), no cookie, no storage, a random id per page. Invite tokens are cut from the path. The provenance of a link written by the app comes as `?via=<code>`: `wa` (WhatsApp signature), `recap` (year recap), `sms` (invite SMS), `web` (recap pages).

Build variables (Vercel project settings), read at build time:

- `PUBLIC_POSTHOG_KEY`: the PostHog project key. Empty means no script at all.
- `PUBLIC_POSTHOG_HOST`: defaults to `https://us.i.posthog.com`.

## Rules

- The site only promises what the app does today. Check the copy when an app release changes a feature.
- Every page exists in French and English.
- No cookie, no pop-up. A new tracked button gets `data-track`, never a library.

## Deploy

Vercel builds production from `main`. Work on a branch, merge into `develop`, then push `develop` to `main` to go live.
