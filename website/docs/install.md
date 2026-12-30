---
id: install
title: Install the CSS framework with npm or a CDN
sidebar_label: Install
description: "Add minstyle.io to a project with npm or one CDN link: a single 15 kB stylesheet (gzipped), no build step and no JavaScript. Supported browsers and CLI."
keywords: [install, npm, CDN, npx, minstyle.io, CSS framework]
---

# Install

Three paths to the same vocabulary. None of them adds a build step on your side.

:::note[Coming from version 2?]

Version 3 renames classes. [Migrate](./migration.md), or pin `minstyle.io@2` to
stay on it.

:::

## npm

One dependency, one stylesheet, no peer requirements.

```bash
npm install minstyle.io
```

Then import it once, at the entry point of your app:

```js
import 'minstyle.io/min';
```

Or reference the file directly if you are not bundling:

```html
<link rel="stylesheet" href="/node_modules/minstyle.io/dist/minstyle.min.css">
```

## CDN

No install at all. Nothing in the package makes a network call at runtime, so
the stylesheet is the only thing you fetch.

```html
<link rel="stylesheet" href="https://unpkg.com/minstyle.io/dist/minstyle.min.css">
```

Pin the version in production, so a release cannot change your rendering:

```html
<link rel="stylesheet" href="https://unpkg.com/minstyle.io@3/dist/minstyle.min.css">
```

## Content Security Policy \{#csp}

The icons, the chevrons and the rating stars are `data:` images inside the
stylesheet. If your site sends a `Content-Security-Policy`, allow them:

```
img-src 'self' data:
```

Without `data:`, they disappear and the only sign is a message in the browser's
console: a button that holds nothing but `ms-icon-x` is blank.

`ms-gauge`, `ms-rating`, `ms-bar`, `ms-donut` and `ms-line` read their values
from a `style` attribute, which `style-src 'self'` blocks. Set them from a
script instead, `element.style.setProperty('--ms-value', '0.7')`, or allow
`style-src-attr 'unsafe-inline'`.

## CLI

The validator and the agent files. They come with the package, so install it
first: `minstyle.io` is its name on npm, `minstyle` belongs to someone else.

```bash
npx minstyle.io init     # sets up Claude Code, Codex, Copilot and Cursor
npx minstyle.io check    # validates every ms-* class in your markup
```

`init` writes the rules, the 26 modifiers and the 41 blocks into your project,
each block with its purpose and the axes it accepts. Parts, utilities and
examples stay in the package, and the file says where. These files are generated from the compiled CSS, so they cannot drift
from what actually ships.

`check` reads HTML and the usual [template formats](./cli.md#what-it-reads). In a
class built at run time, only the names written out in full are checked. V2 names
are recognised and pointed at their replacement.

Wire it into CI and an invented class name stops being a silent failure:

```bash
npx minstyle.io check "src/**/*.{html,jsx,vue}"
```

## Requirements

Node 20 or later for the CLI. The stylesheet needs a browser from mid-2024 on:

| Browser | From |
| --- | --- |
| Chrome, Edge | 125 |
| Firefox | 128 |
| Safari | 17.5 |

Older ones do not know how to derive one color from another, and every label
and link color depends on it.
