---
id: utilities
title: "CSS utility classes: spacing, flexbox, position"
sidebar_label: Utilities
description: "The 214 utility classes of minstyle.io, listed in full: margin and padding, flexbox, display, position, width, colors, shadows and text."
keywords: [utilities, spacing, flexbox, display, helpers, minstyle.io]
toc_max_heading_level: 2
---

import Example from '@site/src/components/Example';

# Utilities

214 classes, each one CSS property set to one value. They stand alone, they
take no modifier, and they never collide with a block name: the families and
the block names are **disjoint sets**, which is what lets the validator read
`ms-p-4` as a utility and `ms-card-body` as a part without a lookup table.

A utility is always `ms-{family}-{value}`. The families below are the whole
list — **if a family is not here, the name does not exist**, and
`npx minstyle.io check` reports it.

Every class on this page is listed in full. That is the point of a finite
vocabulary: there is no `ms-p-13`, no arbitrary value, and nothing to look up
elsewhere.

## The spacing scale \{#scale}

Fifteen of the families below share one scale, `0` to `8`:

| Step | Value |
| --- | --- |
| `0` | `0` |
| `1` | `0.25rem` |
| `2` | `0.5rem` |
| `3` | `0.75rem` |
| `4` | `1rem` |
| `5` | `1.25rem` |
| `6` | `1.5rem` |
| `7` | `1.75rem` |
| `8` | `2rem` |

The index **is** the token number: `ms-p-4` sets `padding: var(--ms-space-4)`.
Nothing to memorise, and nothing to convert.

There is a `--ms-space-10` token, worth 2.5 rem, and it has **no utility**. It
is used internally by `ms-hero` for its band padding; the utility scale stops
at 8 on purpose, because a gap larger than 2 rem is a layout decision, not a
nudge.

## Spacing \{#spacing}

Fourteen families, one per side or pair of sides. The `s` and `e` forms are
**logical** — start and end, not left and right — which is why right-to-left
works without a second stylesheet.

Yes, `ms-ms-4` stutters: the prefix is `ms-` and the family is `ms` for
margin-inline-start. The collision was accepted rather than renaming the
family to something a model would not guess.

### `ms-m-*` — margin, all sides \{#m}

`ms-m-0` `ms-m-1` `ms-m-2` `ms-m-3` `ms-m-4` `ms-m-5` `ms-m-6` `ms-m-7` `ms-m-8`

### `ms-mt-*` — margin block start \{#mt}

`ms-mt-0` `ms-mt-1` `ms-mt-2` `ms-mt-3` `ms-mt-4` `ms-mt-5` `ms-mt-6` `ms-mt-7` `ms-mt-8`

### `ms-mb-*` — margin block end \{#mb}

`ms-mb-0` `ms-mb-1` `ms-mb-2` `ms-mb-3` `ms-mb-4` `ms-mb-5` `ms-mb-6` `ms-mb-7` `ms-mb-8`

### `ms-ms-*` — margin inline start \{#ms}

`ms-ms-0` `ms-ms-1` `ms-ms-2` `ms-ms-3` `ms-ms-4` `ms-ms-5` `ms-ms-6` `ms-ms-7` `ms-ms-8`

### `ms-me-*` — margin inline end \{#me}

`ms-me-0` `ms-me-1` `ms-me-2` `ms-me-3` `ms-me-4` `ms-me-5` `ms-me-6` `ms-me-7` `ms-me-8`

### `ms-mx-*` — margin inline, both sides \{#mx}

`ms-mx-0` `ms-mx-1` `ms-mx-2` `ms-mx-3` `ms-mx-4` `ms-mx-5` `ms-mx-6` `ms-mx-7` `ms-mx-8` `ms-mx-auto`

`ms-mx-auto` is the only margin with an `auto` — it centres a block that has a
width.

### `ms-my-*` — margin block, both sides \{#my}

`ms-my-0` `ms-my-1` `ms-my-2` `ms-my-3` `ms-my-4` `ms-my-5` `ms-my-6` `ms-my-7` `ms-my-8`

### `ms-p-*` — padding, all sides \{#p}

`ms-p-0` `ms-p-1` `ms-p-2` `ms-p-3` `ms-p-4` `ms-p-5` `ms-p-6` `ms-p-7` `ms-p-8`

### `ms-pt-*` — padding block start \{#pt}

`ms-pt-0` `ms-pt-1` `ms-pt-2` `ms-pt-3` `ms-pt-4` `ms-pt-5` `ms-pt-6` `ms-pt-7` `ms-pt-8`

### `ms-pb-*` — padding block end \{#pb}

`ms-pb-0` `ms-pb-1` `ms-pb-2` `ms-pb-3` `ms-pb-4` `ms-pb-5` `ms-pb-6` `ms-pb-7` `ms-pb-8`

### `ms-ps-*` — padding inline start \{#ps}

`ms-ps-0` `ms-ps-1` `ms-ps-2` `ms-ps-3` `ms-ps-4` `ms-ps-5` `ms-ps-6` `ms-ps-7` `ms-ps-8`

### `ms-pe-*` — padding inline end \{#pe}

`ms-pe-0` `ms-pe-1` `ms-pe-2` `ms-pe-3` `ms-pe-4` `ms-pe-5` `ms-pe-6` `ms-pe-7` `ms-pe-8`

### `ms-px-*` — padding inline, both sides \{#px}

`ms-px-0` `ms-px-1` `ms-px-2` `ms-px-3` `ms-px-4` `ms-px-5` `ms-px-6` `ms-px-7` `ms-px-8`

### `ms-py-*` — padding block, both sides \{#py}

`ms-py-0` `ms-py-1` `ms-py-2` `ms-py-3` `ms-py-4` `ms-py-5` `ms-py-6` `ms-py-7` `ms-py-8`

### `ms-gap-*` — gap \{#gap}

`ms-gap-0` `ms-gap-1` `ms-gap-2` `ms-gap-3` `ms-gap-4` `ms-gap-5` `ms-gap-6` `ms-gap-7` `ms-gap-8`

Sets `gap` on a flex or grid container. It is the spacing you want between
siblings: margins on the children collapse, overlap and fight each other,
while a gap is declared once on the parent.

<Example html={`
<div class="ms-d-flex ms-gap-2">
  <span class="ms-badge ms-soft">gap-2</span>
  <span class="ms-badge ms-soft">gap-2</span>
  <span class="ms-badge ms-soft">gap-2</span>
</div>
`} />

## Layout

### `ms-d-*` — display \{#d}

`ms-d-block` `ms-d-flex` `ms-d-grid` `ms-d-inline` `ms-d-inline-block` `ms-d-none`

<Example html={`
<div>
  <span class="ms-badge ms-d-block ms-mb-2">block</span>
  <span class="ms-badge ms-d-inline-block">inline-block</span>
</div>
`} />

### `ms-flex-*` — flex direction and wrapping \{#flex}

`ms-flex-grow-1` `ms-flex-col` `ms-flex-nowrap` `ms-flex-row` `ms-flex-wrap`

`ms-flex-grow-1` is the odd one out: it goes on a **child**, not on the
container, and it makes that child absorb the free space.

### `ms-items-*` — align-items \{#items}

`ms-items-baseline` `ms-items-center` `ms-items-end` `ms-items-start` `ms-items-stretch`

### `ms-justify-*` — justify-content \{#justify}

`ms-justify-around` `ms-justify-between` `ms-justify-center` `ms-justify-end` `ms-justify-evenly` `ms-justify-start`

<Example html={`
<div class="ms-d-flex ms-justify-between ms-items-center ms-bg-muted ms-p-3">
  <strong>Left</strong>
  <span class="ms-badge ms-sm">Right</span>
</div>
`} />

### `ms-col-*` — grid columns \{#col}

`ms-col-1` `ms-col-2` `ms-col-3` `ms-col-4` `ms-col-5` `ms-col-6` `ms-col-7` `ms-col-8` `ms-col-9` `ms-col-10` `ms-col-11` `ms-col-12`

Twelve tracks, on the children of an [`ms-grid`](./blocks/ms-grid.mdx). They
mean nothing outside one.

### `ms-w-*` — inline size \{#w}

`ms-w-auto` `ms-w-full`

Two values only. Anything else is a layout decision that belongs in your own
CSS, or in a grid column.

### `ms-pos-*` — position \{#pos}

`ms-pos-absolute` `ms-pos-fixed` `ms-pos-relative` `ms-pos-static` `ms-pos-sticky`

### `ms-pin-*` — inset \{#pin}

`ms-pin-bottom` `ms-pin-end` `ms-pin-start` `ms-pin-top`

Unlike every other family, these **combine**: `ms-pin-top ms-pin-end` puts a
node in the corner. They set logical insets, so `start` and `end` follow the
writing direction.

<Example html={`
<div class="ms-pos-relative ms-bg-muted ms-p-4" style="height: 5rem">
  <span class="ms-badge ms-sm ms-pos-absolute ms-pin-top ms-pin-end ms-m-2">Corner</span>
</div>
`} />

## Typography

### `ms-text-*` — colour and alignment \{#text}

`ms-text-center` `ms-text-danger` `ms-text-end` `ms-text-info` `ms-text-muted` `ms-text-primary` `ms-text-start` `ms-text-success` `ms-text-warning`

One family, two jobs: the five intents plus `ms-text-muted` set a colour, and
`ms-text-start` / `ms-text-center` / `ms-text-end` set the alignment. They do
not conflict — a class from each half can sit on the same node.

There is **no font-size utility**. Size is an axis on the blocks that have
one, and body text follows the base layer's scale.

<Example html={`
<div class="ms-text-center">
  <p class="ms-text-success">Success</p>
  <p class="ms-text-danger">Danger</p>
  <p class="ms-text-muted">Muted</p>
</div>
`} />

## Decoration

### `ms-bg-*` — background colour \{#bg}

`ms-bg-danger` `ms-bg-info` `ms-bg-muted` `ms-bg-primary` `ms-bg-success` `ms-bg-surface` `ms-bg-warning`

The five intent values **also set the text colour**, black or white
depending on the fill's luminance, so you never have to pair a background with
a matching foreground. The text inside follows, links and `code` included, and
so do the parts of an `ms-menu` or an `ms-footer`. What is muted on purpose, such
as `ms-text-muted`, keeps a colour made for the page.

`ms-bg-surface` and `ms-bg-muted` are the two neutral surfaces, and they follow
the theme — including dark mode — on their own.

<Example html={`
<div class="ms-d-flex ms-gap-2 ms-flex-wrap">
  <span class="ms-p-2 ms-bg-primary">primary</span>
  <span class="ms-p-2 ms-bg-success">success</span>
  <span class="ms-p-2 ms-bg-warning">warning</span>
  <span class="ms-p-2 ms-bg-danger">danger</span>
  <span class="ms-p-2 ms-bg-info">info</span>
  <span class="ms-p-2 ms-bg-surface">surface</span>
  <span class="ms-p-2 ms-bg-muted">muted</span>
</div>
`} />

### `ms-shadow-*` — elevation \{#shadow}

`ms-shadow-lg` `ms-shadow-md` `ms-shadow-none` `ms-shadow-sm`

A card, a form control, a dropdown menu and a dialog already carry one. These
raise anything else, and `ms-shadow-none` lays a card flat.

### `ms-dot-*` — status dots \{#dot}

`ms-dot-danger` `ms-dot-green` `ms-dot-info` `ms-dot-muted` `ms-dot-primary` `ms-dot-red` `ms-dot-success` `ms-dot-warning` `ms-dot-yellow`

Two registers in one family, and the split is deliberate:

- **Literal, unthemed**: `ms-dot-red` `ms-dot-yellow` `ms-dot-green`. Fixed
  colours that ignore the theme. They exist for one thing — the three window
  buttons of [`ms-browser`](./blocks/ms-browser.mdx), which are red, yellow
  and green whatever your brand is. They are also what replaced the unprefixed
  `red` / `yellow` / `green` classes V2 shipped.
- **Themed**: `ms-dot-primary` `ms-dot-success` `ms-dot-warning`
  `ms-dot-danger` `ms-dot-info` `ms-dot-muted`. These follow the tokens, carry
  their own geometry, and repaint under `forced-colors`.

<Example html={`
<div class="ms-d-flex ms-gap-3 ms-items-center">
  <span><span class="ms-dot-success"></span> Online</span>
  <span><span class="ms-dot-warning"></span> Degraded</span>
  <span><span class="ms-dot-muted"></span> Offline</span>
</div>
`} />

A dot is silent to a screen reader — it is an empty node with a background.
The word beside it is what carries the state.

### `ms-icon-*` — the three core icons \{#icon}

`ms-icon-chevron-down` `ms-icon-menu` `ms-icon-x`

A **closed** family of three, and it will stay that way. The admission rule is
narrow: an icon enters the core only when a block cannot render without it.

- `ms-icon-menu` — the small-screen toggle of [`ms-menu`](./blocks/ms-menu.mdx)
- `ms-icon-chevron-down` — the disclosure marker of
  [`ms-dropdown`](./blocks/ms-dropdown.mdx)
- `ms-icon-x` — the dismiss affordance

They are `data:` images: with a Content Security Policy, allow them
([how](./install.md#csp)).

A catalogue of a thousand icon names would be the largest hallucination
surface in the project: every one of them looks exactly like a name this
framework would use. Bring your own icon set, inline the SVG, and put it in an
`ms-card-icon` frame if you want the framed square.

Mark them `aria-hidden="true"` when text beside them says the same thing, and
give the control an `aria-label` when it does not.

## Accessibility

### `ms-sr-only` \{#sr}

`ms-sr-only`

Hides a node visually and keeps it in the accessibility tree. It is the only
utility that exists purely for screen readers, and it is the right answer to
three recurring problems:

- a control whose visible label is an icon;
- a heading a sighted reader gets from the layout;
- a number that needs its unit spoken — "1,284" beside a star rating means
  nothing without "reviews".

<Example html={`
<button class="ms-btn ms-sm" type="button">
  <span class="ms-icon-x" aria-hidden="true"></span>
  <span class="ms-sr-only">Dismiss notification</span>
</button>
`} />

Do not use it to hide content that is only relevant to some users, and do not
use `display: none` when you meant this — that removes the node from the
accessibility tree too.

## When not to reach for a utility

Utilities are for the gap between blocks, not for rebuilding one. If you find
yourself assembling a component out of eight utilities, there is probably a
[block](./blocks/index.md) for it — and the block will keep its accessibility
behaviour, which a pile of utilities will not.

The other boundary is the axes. There is no colour utility beyond the
intents, no font-size utility and no radius utility, because those are
[axes](./axes.mdx) on the blocks that have them. Keeping them out of the
utility set is what holds the modifier vocabulary at twenty-six words.

## The manifest

Every class on this page, with its family and its `docUrl`, is in the
manifest generated from the compiled CSS:

```bash
cat node_modules/minstyle.io/dist/minstyle.classes.json
```

It cannot drift from what renders — it is read out of the stylesheet's own
syntax tree. It is also what the block and modifier lists `npx minstyle.io init`
writes into your agent's context come from, and what `npx minstyle.io check` validates against.
