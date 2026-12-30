---
id: cli
title: CSS class checker and init commands
sidebar_label: CLI
description: npx minstyle.io check reports the CSS classes that do not exist in your HTML, JSX, Vue or Twig. npx minstyle.io init sets up your coding agent.
keywords: [CLI, minstyle check, minstyle init, validator, linter, MS001, minstyle.io]
---

# CLI

Two commands. Neither is ever loaded by a page — the framework has no runtime
JavaScript, and this is a development tool.

```bash
npx minstyle.io check    # validates every ms-* class in your markup
npx minstyle.io init     # writes your agent's context files
```

Node 20 or later.

## `check`

```bash
npx minstyle.io check                        # the working directory, sources only
npx minstyle.io check "src/**/*.html"        # a glob
npx minstyle.io check build                  # a built site
npx minstyle.io check --manifest=path.json   # a manifest elsewhere
```

The manifest defaults to the one shipped in the installed package. Point
`--manifest` at another copy to validate against a different version — the one a
site vendors, for instance.

A directory is read with everything below it, except `node_modules`, `dist` and
the folders whose name starts with a dot. To check a build in `dist`, name it:
`npx minstyle.io check dist`.

Quote globs, so that your shell does not expand them first. `*`, `**`, `?` and
`{a,b}` are supported, and a glob that matches nothing is a usage error.

### Exit codes

| Code | Meaning |
| --- | --- |
| `0` | No violation |
| `1` | At least one grammar violation |
| `2` | Usage error — unknown command or option, missing manifest, unreadable path, no file to check |

The split matters in CI: a path that does not exist must not read as "the file
is invalid".

### What it reads

`.html` `.htm` `.erb` `.twig` `.php` `.jsx` `.tsx` `.vue`
`.svelte` `.astro` `.njk` `.liquid` `.hbs` `.ejs`.

`.js` `.mjs` `.cjs` `.ts` `.mts` `.cts` are read too, but only when you name
them, in full or with a glob. In a script, the names are taken from the strings,
`el.className = "ms-btn-primary"` or `querySelector(".ms-gird")`, and checked for
their existence only. The scan of a folder skips scripts, because their strings
also hold ids, addresses and messages:

```bash
npx minstyle.io check . "src/**/*.{js,ts}"   # the markup, and the scripts of src
```

Any other file you name is read as HTML. If no class is found in it, a warning
says so: `nothing read in app.css`.

A folder holding none of these is a usage error, and the last lines say how much
was read:

```
No errors.
6 files, 577 classes checked
```

Both `class` and `className` are read, quoted or not — a minified page, where
single-class values lose their quotes, is validated like any other. A plain
string between braces, `className={"ms-btn"}`, is read too.

Three kinds of content are **blanked out** before analysis, because they are
not rendered markup: comments (HTML, JSX, Twig, Blade, Handlebars and ERB),
`<script>` bodies and `<style>` bodies.
Line numbers stay accurate.

Any other class value containing a template marker — `{`, `}`, `<%`, `%>`, `<?`, `?>`, `${` — is
built at run time, and so is Vue's `:class`, Svelte's `class:` or Astro's
`class:list`. Only the names **written out in full** are checked there, for
their existence: `cx("ms-btn-primary")` is reported, `ms-${size}` is not. The
summary counts these attributes, so a clean result never hides them. A class list
built outside the attribute, in a variable, is not read at all.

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
| `MS008` | A [tooltip](./base.md#tooltip) with no accessible name | add `aria-label`; a `title`, or an image's `alt`, counts too |
| `MS009` | *(warning)* A block without its required part, and nothing of the framework inside | an empty `ms-card` |
| `MS010` | *(warning)* A control without a label in a `ms-field` | add a `<label>` |

`MS006` is a **warning**, not an error: a part and its block legitimately live
in separate files in any component system, so the check is per file and cannot
be conclusive. `MS009` and `MS010` are warnings for the same reason, and say
nothing when the content comes from elsewhere: a component, a slot, a template
tag.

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
npx minstyle.io init
```

Writes five files at the root of **your** project:

| File | Contents |
| --- | --- |
| `AGENTS.md` | Read by Codex, Copilot and others: the rules, the command to run, the modifiers, the blocks, and where the rest is |
| `CLAUDE.md` | For Claude Code: a single line, `@AGENTS.md` |
| `.cursor/rules/minstyle.mdc` | The same rules, in Cursor's format |
| `.claude/skills/minstyle-css/SKILL.md` | The skill: each block's classes, syntax and rules, and the common mistakes |
| `.agents/skills/minstyle-css/SKILL.md` | The same skill, where Codex looks for it |

It is **idempotent and non-destructive**. In `AGENTS.md` and `CLAUDE.md`, the
block it writes is delimited:

```markdown
<!-- BEGIN:minstyle-agent-rules -->
…
<!-- END:minstyle-agent-rules -->
```

Run it again after upgrading and only what is between the markers is replaced.
A project that already has its own `AGENTS.md` keeps every word of it — the
command has no way to lose human-written content, which is the property that
makes it safe to run in a hook. If one of the two markers is missing or
repeated, it stops with exit code `2` and writes nothing.

If one of `AGENTS.md` and `CLAUDE.md` is a link to the other, the file gets the
rules and the import is left out.

When nothing changed, it says so and writes nothing.

The last three files belong to minstyle.io and are rewritten whole: keep your own
rules elsewhere.

See [Agent context](./agent-context.md) for what those files contain and why.

## In CI

```yaml
- run: npx minstyle.io check "src/**/*.{html,jsx,vue}"
```

That one line is the point of the whole design. An invented class name is
valid HTML: no error is raised, nothing appears in the console, and the
element simply renders wrong. A non-zero exit code is what turns that silent
failure into something a pipeline can catch — and something an agent can read
and correct.

Two things worth wiring up beyond the default:

- **Validate the built output**, not only the sources, if you use a
  templating language. What ships is what matters. Name the folder: `check dist`.
- **Read the warnings** if your components are single-file: they don't change the
  exit code, but `MS006` is only inconclusive when a part and its block are in
  separate files.

## Both commands, together

The loop the framework is built around:

```bash
npx minstyle.io init                    # the agent gets the vocabulary
# … the agent writes markup …
npx minstyle.io check "src/**/*.html"   # the agent gets a verdict
```

Context, then verification. Neither half is much use without the other: a
model given the list still invents names, and a validator with no context
reports the same mistake forever.
