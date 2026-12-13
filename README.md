# TLN FPV homepage

Static site for https://tln-fpv.ee — plain HTML/CSS/JS, no build step and
no dependencies.

## Structure

- `site/index.html` — Estonian (default)
- `site/en/index.html` — English
- `site/ru/index.html` — Russian
- `site/assets/style.css`, `site/assets/main.js` — shared styles and script
- `.github/workflows/deploy.yml` — deploys the `site/` folder to GitHub Pages
  on push to `main`

The contact form posts to Formspree; videos from TikTok / Instagram / YouTube
load only after a click.

## Preview locally

Open `site/index.html` in a browser, or serve the folder:

```bash
python3 -m http.server --directory site 8000
```

## Legacy

The Next.js scaffold (`app/`, `components/`, `lib/`, `package.json`, …) is no
longer used and can be deleted in a cleanup commit. The deployed site is the
`site/` folder only.
