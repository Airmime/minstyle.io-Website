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

## The V2 and V1 documentation

`versioned_docs/` holds a frozen copy of the V2 and V1 docs, served at
`/docs/2.0.2/` and `/docs/1.1.0/`. They are archives: fix a broken link, do not
rewrite them.

All versions share the `ms-` prefix, so an old example is rendered in an iframe
that loads `static/examples/<version>/minstyle.css`. In those pages, a fence marked
` ```html live ` is rendered above its code, and `hide-source` leaves the code
out. `src/components/ArchivedExample.tsx` has the details.

`check:classes` does not validate these examples: they are written with the
classes of their own version, and are not in the built HTML. Do not write old
markup outside a `live` fence: V3 would style it, and the check only reports the
class names V3 does not know.

## Structure

```
docs/            documentation pages (md and mdx)
versioned_docs/  the V2 and V1 docs, frozen
src/components/  Mark (the logo), Example (rendering + code), Home/ (sections)
src/css/         fonts.css, custom.css        — bundled
static/css/      minstyle.min.css, design.css — served as is
static/examples/ stylesheets of the V2 and V1 examples — loaded in their iframes only
sidebars.ts      explicit sidebar: only written pages appear in it
```
