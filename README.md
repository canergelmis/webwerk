# Webwerk

The website of **Webwerk**, a web design studio in Luxembourg: [webwerk.lu](https://webwerk.lu/).

Static HTML, CSS and JavaScript in English, French and German, served by GitHub Pages from `main`.

## Edit

- Projects: `tools/work-data.mjs`. It writes the project pages, the project wall and `llms.txt`.
- Other pages: the English HTML (`index.html`, `about/`, `contact/`), with the French and German text in the matching `assets/**/i18n.js`.
- `fr/`, `de/` and `work/` are generated. Do not edit them by hand.

## Build and check

```
node tools/build-work.mjs
node tools/build-locales.mjs
node tools/sitemap-lastmod.mjs
node tools/check-locales.mjs
```

The last command must pass before a commit.
