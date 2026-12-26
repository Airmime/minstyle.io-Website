---
id: migration
title: Migrate from V2 to V3
sidebar_label: V2 → V3
description: "What changed between minstyle.io 2 and 3: renamed and removed CSS classes, the new spacing scale, and how to migrate a site step by step with the CLI."
keywords: [migration, upgrade, V2, V3, breaking changes, minstyle.io]
---

# Migrating from V2

V3 is a rewrite, not a release. The class names changed, the CSS is generated
from a frozen grammar rather than hand-written, and the framework now ships a
validator.

Nothing forces you to move: **V2 stays on the CDN**, and `npm install
minstyle.io@2` keeps working. Its documentation is still here too: see the
[V2 documentation](/docs/2.0.2/about).

## What changed, and why

| | V2 | V3 |
| --- | --- | --- |
| Class space | open, grown by hand | finite — 350 names, enumerable |
| Naming | a block and its modifiers, whose names vary from block to block | a block and its modifiers, the same 26 words everywhere |
| `!important` | 1227 in the build | 0 — the framework lives in cascade layers |
| Colours | hex, chosen | OKLCH, derived, with contrast measured in CI |
| Dark mode | opt-in | follows the OS, overridable with `data-ms-theme` |
| Validation | none possible | `npx minstyle.io check`, non-zero exit |

The heading of that table is the whole change: V2 could not be validated,
because there was no closed list to validate against.

## Load the new file

| | V2 | V3 |
| --- | --- | --- |
| Stylesheet | `dist/css/minstyle.io.min.css` | `dist/minstyle.min.css` |
| Forced theme | `data-theme="dark"` on `<html>` | `data-ms-theme="dark"` on `<html>` |

## Mostly renames

The structure is the one you know, a block and its modifiers. What changes is
their names: each now belongs to one [axis](./axes.mdx), and means the same thing
on every block.

```html
<!-- V2 -->
<button class="ms-btn ms-action ms-large">Send</button>

<!-- V3 -->
<button class="ms-btn ms-success ms-lg" type="button">Send</button>
```

The validator recognises V2 names and points at the replacement, so you do not
need the mapping in your head:

```bash
npx minstyle.io check "src/**/*.html"
```

## Known removals

| V2 | V3 |
| --- | --- |
| `ms-btn-group` | `ms-d-flex ms-gap-2` around the buttons |
| `ms-label` | `ms-badge` |
| `ms-loading` (block) | `ms-spinner`, or `ms-loading` as a State modifier |
| Font Awesome dependency | none — bring your own icons |
| The colour generator | retheming is one property, `--ms-primary` |

## What the check cannot see

**Spacing changed scale.** V2 counted in rem, V3 counts in steps of 0.25 rem.
`ms-m-1` to `ms-m-8` exist in both, so nothing is reported, but `ms-m-1` goes
from 1 rem to 0.25 rem. The same applies to `ms-mt-*`, `ms-mb-*`, `ms-p-*`,
`ms-pt-*` and `ms-pb-*`. For the same size, `ms-m-1` becomes `ms-m-4` and
`ms-m-2` becomes `ms-m-8`; anything larger needs your own CSS.

**The unprefixed grid is gone.** V2 included Bootstrap's `container`, `row`,
`col-*` and utilities such as `d-flex`. V3 has `ms-container`, `ms-grid`,
`ms-col-*` and `ms-d-*`. The check does not look for the old names, which could
be your project's own, so search for them yourself.

## A migration that is not a big bang

The two majors do not share a prefix collision: every V3 name that differs from
its V2 counterpart differs by more than a modifier. In practice:

1. Install V3 alongside nothing else — remove the V2 stylesheet in the same
   commit, since both define `ms-*`.
2. Run `npx minstyle.io init` so your agent has the V3 vocabulary in context.
3. Run `npx minstyle.io check` and work the list down. When it exits 0, no
   invented or stale `ms-` class remains. Then go through
   [what it cannot see](#what-the-check-cannot-see).
4. Set `--ms-primary` if you had a custom brand colour. That is the whole
   retheme.

Step 3 is the one that makes this tractable. In V2 you would have been reading
diffs looking for class names; here the failure is mechanical, so the tool
finds it.

## Site URLs

The V2 documentation moved to `/docs/2.0.2/`. Its former addresses without a
version number redirect here or to the closest V3 page. For V3, the package
also ships an offline reference:

```bash
ls node_modules/minstyle.io/docs/
```
