---
id: migration
title: V2 → V3
sidebar_label: V2 → V3
description: What changed between minstyle.io 2 and 3, what the old class names map to, and how to migrate without a big-bang rewrite.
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
| Class space | open, grown by hand | finite — 336 names, enumerable |
| Naming | composed, `ms-btn-primary` | block + orthogonal modifiers, `ms-btn ms-primary` |
| `!important` | 1227 in the build | 0 — the framework lives in cascade layers |
| Colours | hex, chosen | OKLCH, derived, with contrast measured in CI |
| Dark mode | opt-in | follows the OS, overridable with `data-ms-theme` |
| Validation | none possible | `npx minstyle check`, non-zero exit |
| Runtime JS | some components | none |

The heading of that table is the whole change: V2 could not be validated,
because there was no closed list to validate against.

## The one rule that renames most of your markup

V2 composed names. V3 forbids composition where the second segment is an axis
word — see [Grammar](./grammar.mdx).

```html
<!-- V2 -->
<button class="ms-btn-primary ms-btn-lg">Send</button>

<!-- V3 -->
<button class="ms-btn ms-primary ms-lg" type="button">Send</button>
```

Applied across the V2 vocabulary, that single rule accounts for the majority of
the edits. The validator recognises V2 names and points at the replacement, so
you do not need this mapping in your head:

```bash
npx minstyle check "src/**/*.html"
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
2. Run `npx minstyle init` so your agent has the V3 vocabulary in context.
3. Run `npx minstyle check` and work the list down. When it exits 0, no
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
