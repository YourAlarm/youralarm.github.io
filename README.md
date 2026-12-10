# Your Alarm documentation

This repository contains the English and German user guide for the [Your
Alarm Android app](https://github.com/YourAlarm/YourAlarmApp). The site is built
with Docusaurus and published to GitHub Pages.

## Run locally

Install Node.js 20 or newer, then run:

```sh
npm ci
npm start
```

Open the local address printed by Docusaurus. Use `npm run build` to build both
locales for production and `npm run serve` to preview that build.

## Write or translate a page

Add English Markdown or MDX pages under `docs/`. Keep the same relative path and
front matter in `i18n/de/docusaurus-plugin-content-docs/current/`, and translate
the content into German. Shared interface text on the home page is translated
in `i18n/de/code.json`.

## Publish

The workflow in `.github/workflows/deploy.yml` builds pull requests and deploys
pushes to `main` and manual runs to GitHub Pages. Enable GitHub Pages for the
repository with **GitHub Actions** as the deployment source.
