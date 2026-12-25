---
id: cli
title: CLI
sidebar_label: CLI
description: The two commands of npx minstyle — check, which validates every ms-* class in your markup, and init, which writes your agent's context files.
keywords: [CLI, minstyle check, minstyle init, validator, linter, MS001, minstyle.io]
---

# CLI

Two commands. Neither is ever loaded by a page — the framework has no runtime
JavaScript, and this is a development tool.

```bash
npx minstyle check    # validates every ms-* class in your markup
npx minstyle init     # writes your agent's context files
```

Node 20 or later.

## `check`

```bash
npx minstyle check                        # the whole working directory
npx minstyle check "src/**/*.html"        # a glob
npx minstyle check build                  # a built site
npx minstyle check --manifest=path.json   # a manifest elsewhere
```

The manifest defaults to the one shipped in the installed package. Point
`--manifest` at another copy to validate against a different version — the one a
site vendors, for instance.

Quote globs, so that your shell does not expand them first. `*`, `**`, `?` and
`{a,b}` are supported, and a glob that matches nothing is a usage error.

### Exit codes

| Code | Meaning |
| --- | --- |
| `0` | No violation |
| `1` | At least one grammar violation |
| `2` | Usage error — unknown command, missing manifest, unreadable path |

The split matters in CI: a path that does not exist must not read as "the file
is invalid".

### What it reads

`.html` `.htm` `.erb` `.twig` `.php` `.jsx` `.tsx` `.vue`
`.svelte` `.astro`.

Both `class` and `className` are read, quoted or not — a minified page, where
single-class values lose their quotes, is validated like any other. A plain
string between braces, `className={"ms-btn"}`, is read too.

Three kinds of content are **blanked out** before analysis, because they are
not rendered markup: HTML and JSX comments, `<script>` bodies and `<style>` bodies.
Line numbers stay accurate.

Any other class value containing a template marker — `{`, `}`, `<%`, `%>`, `${` — is
**skipped**, not flagged. A name assembled at runtime cannot be checked, and
guessing at it would produce false positives in every templating language at
once.

## The codes

| Code | Reports | Example |
| --- | --- | --- |
| `MS001` | An unknown class, with the closest suggestion | `ms-btn-primary` → `ms-btn ms-primary` |
| `MS002` | A V2 class, with its known replacement | `ms-fullwidth` → `ms-block` |
| `MS003` | Two values from the same axis on one element | `ms-sm ms-lg` |
| `MS004` | A modifier with no block class beside it | a lone `ms-primary` |
| `MS005` | A modifier the block does not accept | `ms-badge ms-block` |
| `MS005b` | `ms-disabled` on an element that has the native attribute | on a `<button>` |
| `MS006` | *(warning)* A part whose block appears nowhere in the file | `ms-card-body` with no `ms-card` |
| `MS007` | A reserved unprefixed class | `red` → `ms-dot-red` |
| `MS008` | A [tooltip](./base.md#tooltip) with no accessible name | add `aria-label` |

`MS006` is a **warning**, not an error: a part and its block legitimately live
in separate files in any component system, so the check is per file and cannot
be conclusive.

`MS004` is judged **on the same element**, never by walking up the tree.
Ancestry-based attachment could not be verified on a partial template, and a
rule that only works on whole documents is not a rule.

### `MS005` reads the matrix

Each block accepts some axes and refuses others: `ms-badge` has no Width, and
`ms-alert` takes every Variant except `ms-ghost`. That is the **block × axes
matrix**, and `MS005` enforces it. The message says which of the two went
wrong, the axis or the word, and lists what the block does accept.

It only speaks when the matrix can settle the question. It stays quiet on:

- an element that carries a **part**, such as `ms-pagination-link ms-active` —
  the matrix describes blocks;
- an element with an **unknown or V2 class**, already reported on its own, that
  may stand for the block that would accept the modifier;
- `ms-disabled`, which applies to any element, and `ms-cozy` / `ms-compact`,
  which are inherited by whatever the element contains.

With several blocks on one element, one that accepts the word is enough.

The matrix is not derivable from the compiled CSS. It is documented on each
block's page, and this site's own build verifies those tables against the
framework's source.

## `init`

```bash
npx minstyle init
```

Writes three files at the root of **your** project:

| File | Contents |
| --- | --- |
| `AGENTS.md` | The rules, the command to run, and where the full reference is |
| `CLAUDE.md` | A single line, `@AGENTS.md` |
| `.cursor/rules/minstyle.mdc` | The same rules, in Cursor's format |

It is **idempotent and non-destructive**. The block it writes is delimited:

```markdown
<!-- BEGIN:minstyle-agent-rules -->
…
<!-- END:minstyle-agent-rules -->
```

Run it again after upgrading and only what is between the markers is replaced.
A project that already has its own `AGENTS.md` keeps every word of it — the
command has no way to lose human-written content, which is the property that
makes it safe to run in a hook.

When nothing changed, it says so and writes nothing.

See [Agent context](./agent-context.md) for what those files contain and why.

## In CI

```yaml
- run: npx minstyle check "src/**/*.{html,jsx,vue}"
```

That one line is the point of the whole design. An invented class name is
valid HTML: no error is raised, nothing appears in the console, and the
element simply renders wrong. A non-zero exit code is what turns that silent
failure into something a pipeline can catch — and something an agent can read
and correct.

Two things worth wiring up beyond the default:

- **Validate the built output**, not only the sources, if you use a
  templating language. What ships is what matters.
- **Fail on warnings** if your components are single-file: `MS006` is only
  inconclusive when a part and its block are in separate files.

## Both commands, together

The loop the framework is built around:

```bash
npx minstyle init                    # the agent gets the vocabulary
# … the agent writes markup …
npx minstyle check "src/**/*.html"   # the agent gets a verdict
```

Context, then verification. Neither half is much use without the other: a
model given the list still invents names, and a validator with no context
reports the same mistake forever.
