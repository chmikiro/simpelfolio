# simpelfolio

Privacy-first static portfolio that auto-syncs your public GitHub repos, with a hero card, featured repos, manual ordering and search.


<div align="center">
<img src="https://github.com/chmikiro/simpelfolio/blob/main/images/simpelfolio.png?raw=true" width="600" alt="Portfolio" />
</div>

## Features
- Static site, no build step, no server required
- Auto-syncs public repos daily via GitHub Actions
- Hero card with image (2 squares wide on desktop, 1 on mobile)
- Featured repos, selective display and manual ordering via `portfolio.json`
- Language color dots, last-updated timestamp, client-side search
- Auto light/dark theme (follows system, manual override)
- Strict Content-Security-Policy, zero third-party requests from visitors' browsers
- No cookies, no analytics, no trackers

## Accessibility
- Skip link, landmarks, labelled sections, visible focus rings
- Search has a real label; result counts are announced via a polite status region
- Theme button announces current and next mode
- Hero image needs alt text (the sync fails without it)
- Star counts and language dots are exposed to screen readers properly
- Light-theme accent colour meets WCAG AA contrast
- Respects `prefers-reduced-motion`

## portfolio.json
```json
{
  "hero": { "repo": "my-repo", "image": "images/hero.jpg", "alt": "Describe the image" },
  "hero_in_grid": false,
  "featured": ["repo-a"],
  "order": ["repo-a", "repo-b"]
}
```
- `hero`: one large card with image. Needs `repo`, `image` (under `images/`) and `alt`. Use `null` to disable.
- `hero_in_grid`: `true` also lists the hero repo in the normal grid (default `false`)
- `featured`: extra repos pinned under the hero with a highlighted border
- `order`: full display order (empty = all eligible, most recently pushed first)
- Missing, forked or archived repos give a warning in the workflow log
- Invalid JSON, a missing image or missing alt text fails the workflow

## How it works
- `sync-repos.yml` fetches your public repos via the GitHub API (server-side only)
- Builds `repos.json` (timestamp, hero, featured, repos) and commits it
- `app.js` reads `repos.json` locally; visitors never contact GitHub

## Customization
- **Update frequency:** `cron` line in the workflow
- **Colors:** CSS variables at the top of `style.css`
- **Language colors:** `LANG_COLORS` in `app.js`
- **Text:** header and footer in `index.html`

## Known limitations
- Repo list caps at 100 (`per_page=100`)
- `github.repository_owner` assumes a personal repo, not an org
- Commits made with `GITHUB_TOKEN` may not trigger a Pages rebuild; if the live site looks stale, set Pages source to GitHub Actions
