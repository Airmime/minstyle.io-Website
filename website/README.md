# minstyle.io — site

Docusaurus 3, TypeScript. The showcase and documentation for
[minstyle.io](https://github.com/Airmime/minstyle.io).

```bash
npm install
npm start            # development server
npm run build        # production build
npm run serve        # serve the build
npm run typecheck
```

## The framework's CSS

`minstyle.io@3` is not published on npm yet (`latest` = `2.0.2`). Until then,
`static/css/minstyle.min.css` is a versioned copy of the dist from the
neighboring repository:

```bash
npm run sync:css     # copies the CSS and the manifest from ../../minstyle.io/dist
```

On release: serve the package's file, then delete the copy and the script.

## Checking classes

The site showcases the framework: no nonexistent `ms-*` class may survive in it.
The validator does not read `.mdx`, so it runs on the generated HTML — more
faithful anyway, since that is what the browser receives:

```bash
npm run check:classes    # build, then minstyle check on build/
```

This expects the framework repository to be cloned next to this one.

## Two CSS frameworks on the same page

The site loads Infima (the Docusaurus theme) **and** minstyle. Both live in
cascade layers, and the order of those layers decides — not specificity. Three
things to know before touching the CSS, each documented in a comment where it
applies:

- `docusaurus.config.ts` — the layer order, declared in `headTags` before any
  stylesheet is parsed, and why the theme is the one that yields.
- `docusaurus.config.ts` — the `preserveModernCss` plugin, which stops
  postcss-preset-env from flattening `@layer`, pre-resolving `var()` and
  rewriting `oklch(from …)`.
- `src/css/custom.css` — what the framework's base styles take from the theme
  (navbar, sidebar, table of contents, breadcrumbs, footer), given back there.

`static/css/minstyle.min.css` and `static/css/design.css` are served outside the
bundler: the minifier rewrites OKLCH colors to hex, which breaks the framework's
contrast computation.

## Structure

```
docs/            documentation pages (md and mdx)
src/components/  Mark (the logo), Example (rendering + code), Home/ (sections)
src/css/         fonts.css, custom.css        — bundled
static/css/      minstyle.min.css, design.css — served as is
sidebars.ts      explicit sidebar: only written pages appear in it
```
