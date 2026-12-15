# areed145.github.io

Personal site for Adam Reeder, served by GitHub Pages at <https://areed145.github.io/>.

Plain static HTML, no build step (`.nojekyll` turns Jekyll off):

- `index.html`: the home page and the list of project sites
- `assets/theme.css`: the shared theme (Coconut Barometer colours, DM Sans and JetBrains Mono, light and dark)

The project sites under `areed145.github.io/<repo>/` use the same tokens, so they read as one family.
To add a project, copy one of the `.card` blocks in `index.html`.

Preview locally with `python3 -m http.server` and open http://localhost:8000.
