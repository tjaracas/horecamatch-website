# HorecaMatch website

Pre-launch landing page for HorecaMatch, a hospitality recruitment platform coming to Curaçao. The site uses plain HTML, CSS, and JavaScript and is intended for GitHub Pages at `https://horecamatch.online`.

## Local preview

Open `index.html` directly in a browser, or run this command from the repository root with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000/>. No installation or build is required for the site. Press Ctrl+C in the terminal to stop the preview server.

## Languages and pre-launch actions

English is the default. The language selector switches the page copy, document language, title, and description among English, Nederlands, Español, and Papiamentu. Both primary actions display a pre-launch notice in the selected language.

## Branding

The approved HorecaMatch branding reference is in `assets/images/branding-reference.webp`. The page serves the emblem, favicon, and Handelskade image from the repository.

## Privacy

The pre-launch page does not collect personal data. It has no registration forms, analytics, tracking scripts, cookies, or browser storage. Language selection and launch notices run locally in the browser. GitHub Pages hosts the site and handles incoming HTTP requests.

## Deployment

The GitHub Pages source is the repository root on `main`. The `CNAME` file sets the custom domain to `horecamatch.online`. Check the repository's **Actions** tab for the Pages deployment result after pushing to `main`.
