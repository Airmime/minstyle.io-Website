---
id: index
title: Blocks
sidebar_label: Overview
description: The 39 blocks of minstyle.io, grouped by family — elements, components and layout.
keywords: [blocks, components, elements, layout, minstyle.io]
---

# Blocks

Thirty-nine blocks, in three families. The family tells you what a block needs
to render: an **element** is complete on its own, a **component** requires at
least one part or an imposed tag structure, and a **layout** block only places
things — it signals nothing, so it takes no intent and no variant.

Each block accepts a subset of the eight [axes](../axes.mdx). The subset is
listed in the block's description below, and in full on its own page.

## Elements

The node alone is a complete render. No required part.

| Block | What it is |
| --- | --- |
| [`ms-alert`](./ms-alert.mdx) | A short message about the state of the page, or about the last action. Accepts intent, size, variant, shape, density, orientation. |
| [`ms-avatar`](./ms-avatar.mdx) | A person, as initials or an image, with an optional status dot. Accepts size, variant, shape. |
| [`ms-badge`](./ms-badge.mdx) | A short static label: a count, a state, a tag. Accepts intent, size, variant, shape, state, density. |
| [`ms-btn`](./ms-btn.mdx) | An action. `<button>` for a command, `<a>` for a destination. Accepts intent, size, variant, shape, state, width, density. |
| [`ms-divider`](./ms-divider.mdx) | A horizontal rule, optionally labelled. Accepts size, density, orientation. |
| [`ms-gauge`](./ms-gauge.mdx) | A single ratio, drawn as a dial. Value in `--ms-value`, 0 to 1. Accepts intent, size. |
| [`ms-progress`](./ms-progress.mdx) | How far a task of known length has got. Native `<progress>`. Accepts intent, size, variant, shape. |
| [`ms-quote`](./ms-quote.mdx) | A quotation set apart from the running text. Accepts intent, size, variant, shape. |
| [`ms-rating`](./ms-rating.mdx) | A score out of five, drawn as stars. Value in `--ms-value`, 0 to 1. Accepts intent, size. |
| [`ms-skeleton`](./ms-skeleton.mdx) | A placeholder holding the shape of content still loading. Accepts size, shape. |
| [`ms-spinner`](./ms-spinner.mdx) | Work in progress, of unknown duration. Accepts intent, size. |
| [`ms-switch`](./ms-switch.mdx) | A binary setting that applies immediately. Native checkbox. Accepts intent, size. |

## Components

At least one required part, or an imposed tag structure.

| Block | What it is |
| --- | --- |
| [`ms-accordion`](./ms-accordion.mdx) | Disclosure panels; a shared `name` keeps one open at a time. Accepts size, variant, shape, density. |
| [`ms-article`](./ms-article.mdx) | A preview of a piece of content: image, title, excerpt, metadata. Accepts size, variant, shape, density, orientation. |
| [`ms-bar`](./ms-bar.mdx) | A bar chart drawn from a `<table>`. Each cell carries `--ms-value`. Accepts intent, size. |
| [`ms-breadcrumb`](./ms-breadcrumb.mdx) | The path back up from the current page. Accepts size, variant, shape, density. |
| [`ms-browser`](./ms-browser.mdx) | Frames a screenshot in a browser window. Accepts size, shape. |
| [`ms-card`](./ms-card.mdx) | A self-contained block of related content. Accepts intent, size, variant, shape, density, orientation. |
| [`ms-code`](./ms-code.mdx) | A code sample, optionally titled by a bar. Accepts size, shape. |
| [`ms-dialog`](./ms-dialog.mdx) | A question or a form that holds the page until answered. Native `<dialog>`. Accepts size, shape, density. |
| [`ms-dropdown`](./ms-dropdown.mdx) | A menu revealed on demand. Built on the popover API, no JavaScript. Accepts size, shape. |
| [`ms-empty`](./ms-empty.mdx) | A placeholder for a list, table or view with nothing in it yet. Accepts size, variant, shape, density. |
| [`ms-field`](./ms-field.mdx) | One form control with its label and hint. Validates via `:user-invalid`. Accepts intent, size, shape, density, orientation. |
| [`ms-hero`](./ms-hero.mdx) | The opening block of a page: headline, pitch, call to action. Accepts intent, size, variant, density. |
| [`ms-line`](./ms-line.mdx) | A line chart drawn from a `<table>`. Each row carries `--ms-from` and `--ms-to`. Accepts intent, size. |
| [`ms-list`](./ms-list.mdx) | A vertical list of items, navigable when the items are links. Accepts size, variant, shape, density, orientation. |
| [`ms-menu`](./ms-menu.mdx) | Site navigation: brand, links, and a toggle on small screens. Accepts size, variant, density, orientation. |
| [`ms-mobile`](./ms-mobile.mdx) | Frames a screenshot in a phone case. Accepts size. |
| [`ms-pagination`](./ms-pagination.mdx) | Numbered navigation across pages of results. Accepts intent, size, variant, shape, density. |
| [`ms-price`](./ms-price.mdx) | A price, with its unit or period set smaller. Accepts intent, size. |
| [`ms-stat`](./ms-stat.mdx) | One number, and what it measures. Accepts intent, size, variant, shape, density, orientation. |
| [`ms-step`](./ms-step.mdx) | An ordered sequence of stages, the current one marked `aria-current`. Accepts intent, size, variant, density, orientation. |
| [`ms-tab`](./ms-tab.mdx) | Sibling panels, one visible at a time. Accepts size, variant, width, density, orientation. |
| [`ms-table`](./ms-table.mdx) | Tabular data. Accepts size, variant, density. |
| [`ms-user`](./ms-user.mdx) | A person, with their handle, bio and metadata. Accepts size, variant, shape, density, orientation. |

## Layout

They place. They signal nothing: no intent, no variant.

| Block | What it is |
| --- | --- |
| [`ms-container`](./ms-container.mdx) | Centers content and bounds its width. Accepts size. |
| [`ms-footer`](./ms-footer.mdx) | The page footer: brand, link columns, legal line. Accepts size, density. |
| [`ms-grid`](./ms-grid.mdx) | Twelve-column grid. Children carry `ms-col-*`. |
| [`ms-shell`](./ms-shell.mdx) | Application frame: top bar, side navigation, main region. Accepts size, density. |

## The manifest

Every block, part, modifier and utility — with its axes, its conflicts and a
canonical example — is in `minstyle.classes.json`, generated from the compiled
CSS:

```bash
cat node_modules/minstyle.io/dist/minstyle.classes.json
```

That file is the single source this documentation, the agent context files
written by `npx minstyle init`, and the `npx minstyle check` validator all read
from. None of them can drift from what ships.
