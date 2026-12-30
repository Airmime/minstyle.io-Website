---
id: base
title: Styles for plain HTML elements
sidebar_label: Without a class
description: "What minstyle.io styles without a class: headings, text, links, lists, code, focus and tooltips, and what it deliberately leaves alone."
keywords: [base styles, reset, typography, defaults, classless, focus, minstyle.io]
---

# Without a class

Two of the eight layers touch elements that carry no class at all: `ms.reset`
normalises the browser's defaults, and `ms.base` wires the document to the
tokens.

**This is not a classless mode.** Nothing here draws a component: a
`<button>` with no class is a browser button, and a `<div>` is a `<div>`. What
the base layer does is make an ordinary document — a rendered Markdown file, a
CMS field, the inside of a card — readable and consistent without asking you
to annotate every paragraph.

It is also the part of the framework with **no entry in the manifest**, since
none of it has a name. Hence this page.

## The reset

Eight rules, and no more:

- `box-sizing: border-box` on everything, pseudo-elements included;
- every margin set to zero — the base layer then puts back the ones that
  matter;
- `html` gets `-webkit-text-size-adjust: 100%` and a four-space `tab-size`;
- media elements — `img`, `picture`, `video`, `canvas`, `svg` — become
  `display: block` with a bounded width, so an image never overflows its
  column;
- form controls inherit the document's `font` and `color`, which they
  otherwise refuse to do;
- `textarea` resizes vertically only, so dragging it cannot break the layout;
- `fieldset` and `legend` lose the browser's border and padding;
- long words in paragraphs and headings wrap instead of overflowing.

The `hidden` attribute hides any block, even one that sets its own `display`:
`<p class="ms-alert" hidden>` is gone until you remove the attribute.
`hidden="until-found"` is left to the browser. A `display` in your own CSS,
outside a layer, still wins over it.

## Text

| Element | What the base layer does |
| --- | --- |
| `body` | Background, colour, font stack, base size and line height |
| `h1`–`h6` | Semibold, tight leading, tight tracking, `text-wrap: balance` |
| `p` | `text-wrap: pretty` — no orphan on the last line |
| `p` `ul` `ol` `dl` `figure` `pre` `table` | Vertical rhythm, one space unit |
| `strong` | Semibold |
| `small` | The small step of the scale |
| `mark` | A tinted highlight — the only flat fill in the layer |
| `abbr[title]` | Dotted underline, help cursor |
| `sub` `sup` | Raised or lowered **without** disturbing the line height |
| `figcaption` | Muted, one step down |

The heading scale is fixed: `h1` is `--ms-text-3xl`, `h2` is `2xl`, `h3` is
`xl`, `h4` is `lg`, and `h5`/`h6` share `md`. A heading that starts its
container gets no top margin, so a card does not open with a gap.

`mark` reads as a **role**, not an intent: highlighting a passage is not
reporting a status, which is why it has its own token rather than borrowing
`--ms-warning`.

## Links

Underlined by default, in the brand colour, with an offset that clears
descenders. The underline is not decoration — colour alone is not enough to
identify a link inside a paragraph (WCAG 1.4.1), and it thickens on hover
rather than disappearing.

One exception, and it is worth knowing about:

```css
a:is(.ms-btn, .ms-badge, .ms-menu-link, .ms-menu-brand) {
  color: inherit;
  text-decoration: none;
}
```

A link carrying one of those blocks is no longer a text link — it takes the
block's appearance. Without this rule, `<a class="ms-btn">` would render as an
underlined button.

## Lists

`ul` and `ol` get an indent, and the marker is muted. Two block parts opt out,
because their parent lays them out instead: `ms-menu-list` and
`ms-card-section`.

`dt` is semibold, `dd` is indented.

## Code

| Element | Treatment |
| --- | --- |
| `code` **outside** a `pre` | Tinted inline chip |
| `pre` | Padded block, tinted, rounded, **scrolls horizontally** |
| `kbd` | Bordered key cap, thicker at the bottom |
| `code` `kbd` `samp` `pre` | Monospace stack, slightly reduced |

A `<pre>` scrolls inside its own box. Without that, one long line widens the
entire page and there is no container to hold it back.

This is why [`ms-code`](./blocks/ms-code.mdx) is optional: a bare
`<pre><code>` is already styled. The block adds the frame and the filename
bar, nothing else.

## Focus

```css
:focus-visible {
  outline: 2px solid var(--ms-ring);
  outline-offset: 2px;
}
```

A real `outline`, never a `box-shadow` — a shadow vanishes in forced-colors
mode, and the focus indicator is the last thing that should. The
framework never writes `outline: none` without a ring in its place.

If you restyle focus, keep an outline. Everything else about a control can be
rethemed safely; this cannot.

## Tooltip

A data attribute rather than a class. A tooltip has a content, and a class
cannot carry one:

```html
<button class="ms-btn ms-outline" type="button" data-ms-tooltip="Archive" aria-label="Archive">
  <svg aria-hidden="true">…</svg>
</button>
```

<div className="doc-demo">
  <button className="ms-btn ms-outline" type="button" data-ms-tooltip="Archive">Hover me</button>
</div>

It shows on hover and on keyboard focus, above the control, or below when there
is no room above. No script.

- **It names nothing.** The bubble is a pseudo-element, which screen readers do
  not announce reliably. A control with no visible label still needs its
  `aria-label`; `npx minstyle.io check` reports `MS008` without it.
- **Put it on something focusable.** On a `<span>`, keyboard users never see it.
- **Never the only place for something.** A touch screen has no hover: what
  someone needs in order to act belongs in the page.
- `<input>`, `<img>` and other elements with no content have no pseudo-element.
  Put the attribute on their wrapper.
- Where CSS anchor positioning is unsupported, the bubble always opens above,
  and a container that clips its overflow, a card for instance, cuts it.

There is no `ms-tooltip` class.

## Right-to-left

Set `dir="rtl"` on `<html>`, or on any element, and everything inside follows:
spacing, alignment, borders, menus, charts. There is no second stylesheet.

## What is deliberately left alone

- **`blockquote`.** No style without a class. It appears inside content the
  framework does not own — rendered Markdown, a CMS field, an email body — and
  repainting it there would touch text nobody asked us to touch. The featured
  quotation is [`ms-quote`](./blocks/ms-quote.mdx).
- **`table`.** A bare table stays a bare table;
  [`ms-table`](./blocks/ms-table.mdx) is opt-in for the same reason.
- **`button`, `input`, `select`.** Outside a block, they inherit the document font and nothing
  else. Controls are styled through [`ms-field`](./blocks/ms-field.mdx) and
  [`ms-btn`](./blocks/ms-btn.mdx).
- **`iframe`.** Bounded and unbordered, and that is all.

## Overriding any of it

The base layer sits third in the cascade, and anything you write **outside a
layer** beats it whatever its specificity:

```css
h1 { font-size: 4rem; }
```

No `!important` needed. See [Theming](./theming.md) for the layer order and
what else is safe to move.
