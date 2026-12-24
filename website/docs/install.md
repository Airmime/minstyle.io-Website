---
id: install
title: Install
sidebar_label: Install
description: Install minstyle.io via npm, via CDN, or run the CLI straight from npx. No build step either way.
keywords: [install, npm, CDN, npx, minstyle.io, CSS framework]
---

# Install

Three paths to the same vocabulary. None of them adds a build step on your side.

:::note[Version 3 is in alpha]

`minstyle.io@3` is not on the npm `latest` tag yet — `latest` still resolves to
`2.0.2`. Until the alpha is published, install it explicitly by version, or read
the [migration guide](./migration.md) first.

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

## CLI

The validator and the agent files, run straight from npx — no install needed.

```bash
npx minstyle init     # writes AGENTS.md, CLAUDE.md and .cursor/rules
npx minstyle check    # validates every ms-* class in your markup
```

`init` writes the full class list — with each entry's axes, its conflicts and a
canonical example — into your project, so your agent has the vocabulary in
context. These files are generated from the compiled CSS, so they cannot drift
from what actually ships.

`check` reads HTML plus `erb`, `twig`, `php`, `jsx`, `vue` and `astro`. Classes
assembled at runtime are skipped rather than wrongly flagged, and V2 names are
recognised and pointed at their replacement.

Wire it into CI and an invented class name stops being a silent failure:

```bash
npx minstyle check "src/**/*.{html,jsx,vue}"
```

## Requirements

Node 20 or later for the CLI. The stylesheet itself has no requirement beyond a
browser that supports cascade layers, OKLCH and logical properties — Baseline
2023 onward.
