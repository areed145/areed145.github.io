# areed145 style guide

This is how every areed145 site, dashboard and docs page should look and read. The home page
(`assets/theme.css` in this repo) is the reference implementation. When a repo disagrees with this
file, this file wins.

## Principles

- **Restrained.** Neutral surfaces, one accent. Use colour to carry meaning, not to decorate.
- **Grafana feel.** Dark mode uses Grafana's dark neutrals. The accent is the Homelab docs cyan `#36e8ff`,
  the one blue in dark mode. Synthwave pink `#ff1493` comes second.
- **Same frame everywhere.** Every site shares the header, the avatar, the "All projects" link,
  the fonts and the light and dark behaviour, so they read as one family.
- **No outside dependencies you can't control.** Vendor libraries into the repo. Don't use tile
  services or APIs that need keys, and don't load third-party scripts at runtime. Google Fonts is
  the one exception.

## Colour tokens

Use CSS custom properties. Don't hard-code hex values in components.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--cb-bg` | `#f6f5f3` | `#111217` | Page background. Dark is Grafana's canvas. |
| `--cb-card` | `#ffffff` | `#181b1f` | Cards and panels. Dark is Grafana's panel colour. |
| `--cb-ink` | `#1c1917` | `#d8d9e0` | Body text |
| `--cb-muted` | `#6f6a65` | `#9a9bab` | Secondary text, labels, axes |
| `--cb-line` | `#e4e1dc` | `#2c2e35` | Hairline borders, grid lines |
| `--cb-chip` | `#efede9` | `#22252b` | Chips, hover fills, empty heatmap cells |
| `--cb-accent` | `#0063dc` | `#36e8ff` | The one accent: links, current nav item, key numbers |
| `--cb-accent-soft` | `#e6effc` | `#163237` | Tinted background behind accent text |

**Accent rules**
- Use one accent per page. Cards, chips, panels and stat tiles use the accent or neutrals, never a
  rotating palette.
- Reserve the Synthwave gradient (`#36e8ff` to `#ff1493`) for the one hero phrase on the home
  page, in dark mode only.
- Text on a filled accent background is `#111217` in dark mode, since white is unreadable on cyan.
- A hover can add a faint accent glow in dark mode. Light mode gets a shadow lift.

## Data colours

These apply only where colour tells data apart.

| Role | Light | Dark |
| --- | --- | --- |
| Good, beat, us | `#1d4ed8` | `#36e8ff` |
| Bad, missed, them | `#c2410c` | `#ff8b39` |
| Heatmap and gradient ramp, low to medium to high | `#01c7fc` to `#ffbc1c` to `#e63b7a` | same |

- Empty cells use `--cb-chip`. The three-stop ramp matches Coconut Barometer's low, medium and high
  settings, so heatmaps, density maps and bar gradients read the same on every site.
- The good/bad pair is blue and orange, never red and green. It holds up for colour-blind viewers.
- When you need categorical colours, for example a languages bar, use this six-colour order.
  Light: `#db2777 #0063dc #7c3aed #0d9488 #b45309 #ea580c`. Dark (Synthwave):
  `#36e8ff #ff1493 #b967ff #ffbc1c #7ee787 #ff8b39`. Show "Other" in `--cb-muted`.
- Maps use one colour per kind. Areas are a single fill. Pins use the accent. Don't give each
  country its own colour.

## Light and dark

- Light mode is the default. Switch to dark when the system asks for it, or when the user sets
  `data-theme="dark"` on `<html>`.
- Save the user's choice in `localStorage` under `theme` (`"light"` or `"dark"`). All
  `areed145.github.io` sites share that key, so one toggle sets them all. Read it in `<head>`,
  before first paint.
- Set `<meta name="theme-color">` for both schemes: `#f6f5f3` and `#111217`.

## Type

- **DM Sans** for everything (400, 500, 600 and 700).
- **JetBrains Mono** for labels, dates, tags, counts and code.
- Headings use tight tracking (`letter-spacing: -.015em`). H1 is about 34px on desktop and 26px on
  phones. Body text is 16px with a 1.6 line height. Small labels are 12 to 13px.
- Use tabular numbers (`font-variant-numeric: tabular-nums`) in tables and stat tiles.

## Shape and layout

- Cards: 16px radius, 1px `--cb-line` border, `--cb-card` fill, 20 to 24px padding.
- Pills and chips: fully rounded. Buttons and inputs: 8px radius, 44px minimum height.
- Content width is about 1100 to 1280px, with 32px gutters (16px on phones).
- Section heads have the title on the left, a one-line muted caption on the right and a hairline
  underneath.

## Shared frame (every site)

- A header on `--cb-bg` with a hairline bottom border and a sticky position where the page scrolls.
- On the left, the brand: the round avatar (`https://areed145.github.io/assets/avatar.png`, 32px
  circle) and the site name, with no logo marks or monograms.
- An **All projects** pill linking to `https://areed145.github.io/`, showing a 20px avatar. Below
  1100px it collapses to the avatar alone.
- Navigation uses pill links. The current page gets the accent text on `--cb-accent-soft`.
- The footer is small, muted text with a source link.

## Docs sites (MkDocs Material)

- Theme overrides live in the repo root under `overrides/`, never under `docs/`. Put the
  All-projects pill in `overrides/main.html` (`{% block scripts %}`), after
  `.md-header__title`.
- Set the fonts in `mkdocs.yml` (`font: text: DM Sans, code: JetBrains Mono`) and the colours in
  `docs/stylesheets/*.css`, mapping `--md-*` variables onto the tokens above.
- Use the `slate` scheme for dark, set to the dark tokens above.

## Charts

- Draw charts as inline SVG or lightweight libraries. Grid lines use `--cb-line`, and axis text
  uses `--cb-muted` at 12px.
- In SVG, set colours with `style="fill:var(--x)"`, because presentation attributes don't accept
  `var()`.
- Every chart needs an `aria-label` and a table or `<title>` fallback for its values.

## Writing

- Plain, specific and short. Use sentence case for headings and buttons.
- Lead with the result. Use numbers when they exist. Spell out jargon on first use.
- Avoid exclamation marks and marketing words.

## Shipping

- Static where possible. GitHub Pages, with `.nojekyll` for hand-built sites.
- After changing a CSS or JS file, bump its cache-buster (`theme.css?v=N`). Browsers otherwise
  show the old file for up to 10 minutes.
- Check both themes, at desktop width and at 390px, before opening a PR.

## New repo checklist

- [ ] Load DM Sans and JetBrains Mono.
- [ ] Define the colour tokens, or link `https://areed145.github.io/assets/theme.css`.
- [ ] Add the header with the avatar brand and the All projects pill.
- [ ] Make the theme follow the system and the saved `localStorage.theme`.
- [ ] Use one accent, and data colours only for data.
- [ ] Add a link to the repo from the home page's Projects grid once it's live.
