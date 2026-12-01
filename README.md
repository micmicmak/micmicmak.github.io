# micmicmak.github.io

Personal site of **Michael Mak**, a data scientist working in computer vision and machine learning.

It is plain HTML and CSS with no build step, and it runs on GitHub Pages.

## Structure

```text
index.html                 page content and SEO/Open Graph meta
assets/css/tokens.css      design tokens: colors, type, spacing, motion (light + dark)
assets/css/base.css        reset, typography, header, buttons, footer
assets/css/components.css  detection boxes, class chips, hero viewfinder
assets/css/sections.css    hero, highlights, focus, experience, toolkit, education, contact
assets/js/main.js          nav scroll-spy (optional; the page works without JS)
assets/img/                favicon + 1200×630 social preview (og-image.png)
.nojekyll                  serve files as-is (skip Jekyll)
```

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a **public** repository named exactly `micmicmak.github.io` on GitHub.
2. Push this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "feat: personal site"
   git remote add origin git@github.com:micmicmak/micmicmak.github.io.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**, set **Source: Deploy from a branch**, and pick **Branch: `main` / root**.
4. After a minute or so, the site is live at <https://micmicmak.github.io/>.

If you use a different repository name, the site is served from `https://micmicmak.github.io/<repo>/`. In that case, update the `canonical`, `og:url` and `og:image` URLs in `index.html`.

## Editing notes

- **Availability badge.** The "Open to roles · HK" pill in the header is the `.status-pill` element. Remove it or reword it as needed.
- **Colors carry meaning.** Each focus area is a "detection class": `is-vision`, `is-video`, `is-pose`, `is-mlops` or `is-edge`. Keep the same class on related items so the colors stay consistent.
- **Security.** A Content-Security-Policy `<meta>` allows only same-origin scripts and Google Fonts. Avoid inline `<script>` and `style="…"` attributes, because the policy blocks them.
- **Social preview.** If you change the headline, regenerate `assets/img/og-image.png` (1200×630).
