---
id: theming
title: CSS theming and dark mode
sidebar_label: Theming
description: Change the color, the font, the radius and the spacing of minstyle.io with CSS custom properties, and control dark mode. Every token, with its default.
keywords: [theming, tokens, custom properties, dark mode, OKLCH, colors, minstyle.io]
toc_max_heading_level: 2
---

import Example from '@site/src/components/Example';

# Theming

The default colour is **neutral**: black in light mode, white in dark mode.
Making it yours is **one declaration**:

```css
:root { --ms-primary: oklch(0.62 0.19 250); }
```

Everything derived from it — the hover state, the links, the label colour on a
filled control — follows, in both modes. The label is computed from the fill, so
it stays readable whatever you choose. Links keep your hue, darkened or
lightened if it is too pale, or too dark, to be read as text.

The same markup, by default and with three other values:

<Example html={`
<div class="ms-d-flex ms-flex-wrap ms-gap-4 ms-items-center">
  <button class="ms-btn" type="button">Default</button>
  <button class="ms-btn" type="button" style="--ms-primary: oklch(0.55 0.19 265)">Blue</button>
  <button class="ms-btn" type="button" style="--ms-primary: oklch(0.52 0.13 155)">Green</button>
  <button class="ms-btn" type="button" style="--ms-primary: oklch(0.8 0.16 85)">Yellow</button>
</div>
`} />

`style` is only there to show them side by side: in a project, the value goes on
`:root`, once.

The rest of this page is what else you can move, and what you should not.

## Two storeys of tokens

Tokens come in two layers, and only one of them is meant to be read by your
CSS:

- **Primitives** — the neutral ramp, `--ms-n-0` to `--ms-n-950`. Raw values.
  No block consumes them directly.
- **Semantic roles** — `--ms-surface`, `--ms-text`, `--ms-border`… These are
  what the blocks read, and what you should read too.

Referring to a role rather than a value is what makes dark mode free: the role
changes, everything that named it follows.

All colours are real CSS colours in **OKLCH**, never RGB triplets. That is
what allows `oklch(from …)` to derive one colour from another at render time,
which is how a label's colour is computed from the fill it sits on.

## Surface roles

| Token | Role |
| --- | --- |
| `--ms-bg` | The page background |
| `--ms-bg-subtle` | A recessed area — a band, a hero, an empty state |
| `--ms-surface` | A raised panel: cards, menus, inputs |
| `--ms-surface-hover` | That panel, hovered — also the track of a progress bar |
| `--ms-text` | Body text |
| `--ms-text-muted` | Secondary text: metadata, hints, captions |
| `--ms-border` | The ordinary hairline |
| `--ms-border-strong` | A border that has to be seen |
| `--ms-border-control` | The border of a form control — held to 3:1 |
| `--ms-primary` | Your brand colour. Neutral until you set it |
| `--ms-control` | The fill of a field or an outlined button. Derived from `--ms-surface`, a little lighter in dark mode |
| `--ms-primary-hover` `--ms-primary-fg` | A hover and a text colour for the default primary, for your own CSS. **No block reads them**: blocks derive both from `--ms-primary` |
| `--ms-ring` | The focus outline |

`--ms-border-control` is separate from `--ms-border` for one reason: a control
with no visible label is identified by its border alone, so that border is
held to a 3:1 contrast ratio. Ordinary decorative hairlines are not, and
holding them to it would flatten every card on the page.

Two more roles are **derived** from the others:

| Token | Derived from |
| --- | --- |
| `--ms-link` | `--ms-primary`, clamped like the text step below |
| `--ms-mark` | 30% of `--ms-warning` mixed into `--ms-bg` |

## Intents

`--ms-success` `--ms-warning` `--ms-danger` `--ms-info`, plus `--ms-primary`
above. The Intent [axis](./axes.mdx) has exactly these words, and
[`ms-gradient`](./axes.mdx#intent), which has its own two tokens.

Each intent produces **two** steps, not one:

- the **fill**, used as a background;
- a **text step**, clamped so it stays readable on the page background.

You set one colour and get both. The clamp bounds live in `--ms-i-text-min`
and `--ms-i-text-max`, and they **invert in dark mode** — which is the whole
reason a warning does not become a glowing yellow smear on a dark page.

The soft variant and its hairline have their own bounds: `--ms-i-soft` is the
lightness of the wash, `--ms-i-soft-c` the share of the colour's chroma it
keeps, `--ms-i-line` the lightness of the line around it. All three change in
dark mode.

### The brand ramp

`--ms-gradient-from` and `--ms-gradient-to` are the only decorative colours in
the framework, and the only ones **identical in light and dark**. They paint
`ms-gradient`, the sixth Intent word.

```css
:root {
  --ms-gradient-from: oklch(0.85 0.12 45);
  --ms-gradient-to: oklch(0.685 0.205 15);
}
```

## Typography

| Token | What it sets |
| --- | --- |
| `--ms-font` | The body stack |
| `--ms-font-mono` | The monospace stack |
| `--ms-weight-normal` `--ms-weight-medium` `--ms-weight-semibold` `--ms-weight-bold` | The four weights used |
| `--ms-text-xs` `--ms-text-sm` `--ms-text-md` `--ms-text-lg` `--ms-text-xl` `--ms-text-2xl` `--ms-text-3xl` | The fixed scale: 12, 13, 14, 16, 20, 24 and 30 px, in `rem` |
| `--ms-text-4xl` `--ms-text-5xl` | The two fluid display sizes, in `clamp()` |
| `--ms-leading` `--ms-leading-tight` | Line height |
| `--ms-tracking-tight` `--ms-tracking-wide` | Letter spacing |

The font stack names **Geist** and **Geist Mono**, then falls back to the
system's. Neither is loaded: there is no `@import` from Google Fonts and no
bundled webfont. Load them yourself to get them, or name another face:

```css
:root { --ms-font: "Your Face", ui-sans-serif, system-ui, sans-serif; }
```

`--ms-text-5xl` is consumed by **no block**. It is provided for you, for a
headline larger than any `ms-hero` needs.

## Spacing, density, shape, motion

| Token | Notes |
| --- | --- |
| `--ms-space-1` … `--ms-space-8` | The scale behind every spacing [utility](./utilities.md): the number times 4 px, in `rem` |
| `--ms-space-10` | 2.5 rem — used internally, **no utility exposes it** |
| `--ms-density` | `1`, or `0.72` under `ms-compact`. Inherited |
| `--ms-radius-sm` `--ms-radius` `--ms-radius-lg` `--ms-radius-full` | The Shape axis reads these |
| `--ms-border-width` | One hairline width, everywhere |
| `--ms-shadow-sm` `--ms-shadow-md` `--ms-shadow-lg` | Elevation: `sm` for a control or a card, the other two for what floats above the page |
| `--ms-duration` `--ms-ease` | Every transition |

`--ms-density` **inherits**, which is what makes `ms-compact` on a container
tighten everything inside it without the children knowing.

`--ms-duration` drops to `0s` under `prefers-reduced-motion`. That is why you
should express transitions with the token rather than a literal: yours will
keep running when the user asked for stillness.

## Two glyphs are tokens

`--ms-chevron` and `--ms-star` hold data URIs. A literal with two consumers is
a token — the chevron is read by both `ms-icon-chevron-down` and the accordion
marker, and the star is read directly by `ms-rating`, which is why there is no
`ms-icon-star` utility.

## Dark mode, in three levels

```
prefers-color-scheme          the OS decides
[data-ms-theme="dark"]        you decide
[data-ms-theme="light"]       you decide, against the OS
```

With no attribute, the framework follows the operating system. Set
`data-ms-theme` on `<html>` and it wins:

```html
<html data-ms-theme="dark">
```

Twenty-two tokens are redefined in dark mode — the surfaces, the text, the
borders, the intents and the clamp bounds. Everything else, including the
brand ramp and the whole spacing and typography scale, is shared.

If you offer a theme toggle, write the attribute and persist it yourself.
There is no JavaScript in the framework to do it for you:

```js
document.documentElement.setAttribute('data-ms-theme', 'dark');
```

## Values are not tokens

Three custom properties carry **data**, not appearance. They are written per
element, in a `style` attribute, and they are always normalised from 0 to 1:

| Property | Read by |
| --- | --- |
| `--ms-value` | [`ms-gauge`](./blocks/ms-gauge.mdx), [`ms-rating`](./blocks/ms-rating.mdx), [`ms-bar`](./blocks/ms-bar.mdx), [`ms-donut`](./blocks/ms-donut.mdx) |
| `--ms-from` / `--ms-to` | [`ms-line`](./blocks/ms-line.mdx) |

That is where a value belongs. A class cannot hold one without making the
vocabulary infinite, which is exactly what a finite class space is trying to
avoid — see [Grammar](./grammar.mdx).

## Overriding without `!important`

The framework lives in **cascade layers**, declared in this order:

```css
@layer ms.reset, ms.tokens, ms.base, ms.layout,
       ms.elements, ms.components, ms.axes, ms.utilities;
```

Any CSS of yours that sits **outside** a layer beats all of them, whatever its
specificity. So overriding a block is a plain rule:

```css
.ms-card { border-style: dashed; }
```

No `!important`, no specificity war, no `:not(:not(…))`. The build ships
**zero** `!important` — V2 had 1,227 — and that is the property that makes it
possible.

If you want your own overrides to be layered too, declare them after the
framework's:

```css
@layer ms.utilities, app;
@layer app { /* … */ }
```

## What not to change

- **The neutral ramp.** `--ms-n-*` feeds the surface roles; move it and you
  move the contrast guarantees with it. Change the roles instead.
- **`--ms-i-text-min` / `--ms-i-text-max`.** They are the clamp that keeps
  intent text readable, and they were measured, not chosen.
- **The focus ring's visibility.** Retinting `--ms-ring` is fine; removing the
  outline is not.

Retheming through `--ms-primary` is tested on each build: 5,832 colours spread
over sRGB, on every variant, at rest and hovered, in both modes, and none drops
below 4.5:1. A colour outside sRGB, such as `oklch(0.52 0.3 195)`, is clipped by
the browser and is not covered. Reaching past the roles into the primitives is where that
guarantee stops applying.
