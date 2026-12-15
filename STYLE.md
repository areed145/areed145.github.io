# areed145 style guide

This is how every areed145 site, dashboard and docs page should look and read. It is taken from
the two sites that set the look: the **Coconut Barometer** app
(`coconut_barometer/web/static/css/app.css`) and the **Homelab docs**
(`homelab-public/docs/stylesheets/extra.css`). The home page (`assets/theme.css` in this repo)
implements it for static pages. When a repo disagrees with this file, this file wins. fuzer keeps
its own look.

## Principles

- **Restrained.** Neutral surfaces and one accent. Colour carries meaning, not decoration.
- **Grafana feel.** Dark mode uses Grafana's dark grays (canvas `#111217`, panels `#181b1f`), so
  the sites, Grafana and the apps look like one place. The accent is the Homelab cyan `#36e8ff`.
  Pink `#f17aa6` comes second, and only for data.
- **Same frame everywhere.** Every site shares the header, the avatar, the "All projects" link,
  the fonts and the light and dark behaviour.
- **Tokens, not values.** Components use `var(--…)`, never raw hex. Prefer shared components to
  one-off rules.
- **No outside dependencies you can't control.** Vendor libraries into the repo. Don't use tile
  services or APIs that need keys, and don't load third-party scripts at runtime. Google Fonts is
  the one exception.

## Colour tokens

Coconut Barometer names are on the left. Static pages and the docs use the `--cb-*` names.

| Coconut | Static and docs | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `--bg` | `--cb-bg` | `#f6f5f3` | `#111217` | Page background |
| `--surface` | `--cb-card` | `#ffffff` | `#181b1f` | Cards, panels, tiles |
| `--surface-2` | `--cb-chip` | `#efede9` | `#22252b` | Chips, table heads, code, bar tracks, empty cells |
| `--fg` | `--cb-ink` | `#1c1917` | `#f3f1ee` | Body text |
| `--muted` | `--cb-muted` | `#6f6a65` | `#9fa1ab` | Labels, captions, axes |
| `--line` | `--cb-line` | `#e4e1dc` | `#2c2f35` | Hairline borders, grid lines |
| `--accent` | `--cb-accent` | `#0063dc` | `#36e8ff` | Links, focus, current item, primary button |
| `--accent-fg` | `--cb-accent-fg` | `#ffffff` | `#07191b` | Text on a filled accent |
| `--accent-soft` | `--cb-accent-soft` | `#e6effc` | `#163237` | Selected chip, row hover, text selection |

**Accent rules**
- One accent per page. Cards, chips, panels and stat tiles use the accent or neutrals, never a
  rotating palette.
- Text on a filled accent uses `--accent-fg`. White on cyan is unreadable.
- Hover on a card or button turns its border to the accent and lifts the shadow. No glow on
  surfaces. The one glow is a thin cyan ring on the avatar or logo in dark mode.
- The one gradient is the home page's hero phrase in dark mode, `--chart-1` to `--chart-2`.

## Status and data colours

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--ok` | `#15803d` | `#4ade80` | Good, applied, up, beat |
| `--no` | `#c62828` | `#f87171` | Failed, error, danger |
| `--warn` | `#b45309` | `#fbbf24` | Warning, busy, down, missed |
| `--chart-1` | `#0063dc` | `#36e8ff` | First series, bar fills (same as the accent) |
| `--chart-2` | `#e05a8a` | `#f17aa6` | Second series, map pins |
| `--chart-3` | `#2e9e6b` | `#4fc28e` | Third series |
| `--chart-4` | `#c2410c` | `#fb923c` | Fourth series |
| `--chart-5` | `#7c3aed` | `#b392f0` | Fifth series, only when four aren't enough |
| `--chart-6` | `#0d9488` | `#fbbf24` | Sixth series, only when five aren't enough |
| Ramp | `#01c7fc` → `#ffbc1c` → `#e63b7a` | same | Heatmaps and anything showing an amount |

- Up and down text (a +3.2 or −1.4) uses `--ok` and `--warn`, as in Coconut's `.up` and `.down`.
  Keep `--no` for real failures.
- Two-sided charts, such as us against them or beat against missed, use `--chart-1` and
  `--chart-2`, so cyan always comes before pink.
- Use the chart colours in order. Show "Other" in `--muted`. Most charts need one or two.
- The ramp is Coconut Barometer's low, medium and high gradient. Empty cells use `--surface-2`.
- Maps use one colour per kind. Areas are a single `--chart-1` fill and pins use `--chart-2`.
  Don't give each country its own colour.

## Light and dark

- Follow the system by default. Switch when the user sets `data-theme="light"` or
  `data-theme="dark"` on `<html>`.
- Define the dark tokens twice, once in `@media (prefers-color-scheme: dark)` under
  `:root:not([data-theme="light"])` and once under `:root[data-theme="dark"]`, because a media
  query and an attribute can't share one rule.
- Save the user's choice in `localStorage` under `theme`. All `areed145.github.io` sites share it.
  Read it in `<head>`, before first paint.
- Set `<meta name="theme-color">` for both schemes: `#f6f5f3` and `#111217`.
- MkDocs sites use the `slate` scheme for dark, mapped onto the dark tokens.

## Type

- **DM Sans** for text (400 to 700). **JetBrains Mono** for code, dates and counts. Apps may fall
  back to `ui-monospace`.
- Seven sizes: 11, 12, 13, 15, 17, 20 and 24px. Body text is 15px in apps and dashboards, 16px on
  the home page. Headings use weight 700 and slight negative tracking (`-.01em`).
- **Card labels** are 12px, weight 600, uppercase, `.05em` tracking, in `--muted`. Use them for
  card titles, table heads, KPI labels and nav section titles.
- **Section headings** (`h2`) have a 2px `--accent` underline, as in the Homelab docs.
- Numbers in tables and tiles use `font-variant-numeric: tabular-nums`.

## Spacing and shape

- Spacing steps: 4, 8, 12, 16, 24 and 32px.
- Radii: 6px for buttons, inputs, code and icons; 10px for cards, tables, panels and maps; fully
  round for pills, chips and nav links.
- Controls are 36px tall. Chips are 12px text with a 1px `--line` border.
- Shadows: `0 1px 4px` at 12% black in light and 50% in dark; lifted, `0 6px 20px` at 18% and 55%.
- Content width is about 1080 to 1280px, with 16 to 24px gutters.

## Components

- **Card:** `--surface`, 1px `--line` border, 10px radius, 16px padding, card label on top.
- **KPI tile:** card label on top, then the number at 24px bold in `--fg`, then a muted note.
- **Buttons:** default is `--surface` with a `--line` border. Primary is filled `--accent` with
  `--accent-fg` text. Hover turns the border to the accent.
- **Chips and presets:** pills. Selected is filled `--accent` (presets) or `--accent-soft` with an
  accent border (chips).
- **Tables:** head on `--surface-2` with card-label text; rows split by `--line`; hover row
  `--accent-soft`.
- **Bars:** a 10px pill track in `--surface-2` with a `--chart-1` fill.
- **Admonitions:** a card with a 4px left border in the accent, `--ok`, `--warn` or `--no`.

## Shared frame (every site)

- A header bar 60px tall on `--bg`, with a 1px hairline bottom border (61px in all), sticky where the page
  scrolls. MkDocs sites set `.md-header__inner { height: 60px }`, keep the logo at 36px and put the tabs in their
  own row below.
- On the left, the brand: the round avatar (`https://areed145.github.io/assets/avatar.png`, 32px
  circle) and the site name, with no logo marks or monograms.
- An **All projects** pill linking to `https://areed145.github.io/`, showing a 20px avatar. Below
  1100px it collapses to the avatar alone.
- Navigation uses pill links in `--muted`. The current page gets accent text on `--accent-soft`.
- The footer is small, muted text with a source link.

## Docs sites (MkDocs Material)

- Copy `homelab-public/docs/stylesheets/extra.css` as the starting point. It maps every `--md-*`
  variable onto the tokens above.
- Theme overrides live in the repo root under `overrides/`, never under `docs/`. Put the
  All-projects pill in `overrides/main.html` (`{% block scripts %}`), after `.md-header__title`.
- Set the fonts in `mkdocs.yml` (`font: text: DM Sans, code: JetBrains Mono`) and use
  `primary: custom` and `accent: custom` in both palettes.

## Charts

- Draw charts as inline SVG or a light library (uPlot). Grid lines use `--line`, axis text uses
  `--muted` at 11 to 12px, and data labels use `--fg`.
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
- [ ] Define the tokens, or link `https://areed145.github.io/assets/theme.css`.
- [ ] Add the header with the avatar brand and the All projects pill.
- [ ] Make the theme follow the system and the saved `localStorage.theme`.
- [ ] Use one accent, card labels for titles, and chart colours only for data.
- [ ] Add a link to the repo from the home page's Projects grid once it's live.
