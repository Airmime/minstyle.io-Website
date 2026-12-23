---
id: agent-context
title: Agent context
sidebar_label: Agent context
description: What ships in the package for coding agents — AGENTS.md, SKILL.md, the manifest — and how the context-then-verification loop works.
keywords: [agents, AGENTS.md, CLAUDE.md, SKILL.md, cursor rules, manifest, LLM, minstyle.io]
---

# Agent context

An invented class name is a **silent failure**: the HTML stays valid, no error
is raised, nothing appears in the console, and the element renders wrong.

That failure is rare when a human who knows the framework writes the markup.
It is common when a coding agent does: the model has seen a hundred CSS
frameworks in training and will confidently reach for `ms-btn-primary`, which
looks exactly like a name this framework would use.

Two things address it, and they only work together:

1. **Context** — the vocabulary, in the model's window, generated from what
   actually shipped.
2. **Verification** — a command that exits non-zero on anything outside it.

Context alone still produces invented names. Verification alone reports the
same mistake forever. This page covers the first; the [CLI](./cli.md) covers
the second.

## What `npx minstyle init` writes

Three files, at the root of your project:

### `AGENTS.md`

The convention most coding agents read. It gets the rules and a pointer to the
full reference, between markers:

```markdown
<!-- BEGIN:minstyle-agent-rules -->
## minstyle.io

This project uses minstyle.io: semantic CSS classes drawn from a finite,
enumerable vocabulary. Never invent one — `ms-btn-primary` does not exist,
`ms-btn ms-primary` does.
…
<!-- END:minstyle-agent-rules -->
```

### `CLAUDE.md`

One line — `@AGENTS.md` — so Claude Code picks up the same file rather than a
second copy that can drift.

### `.cursor/rules/minstyle.mdc`

The same rules in Cursor's format, scoped by glob to markup files and set to
apply always.

Unlike the two above, this file is **owned entirely** by minstyle and
regenerated wholesale. Nothing else is expected to live in it.

## Nothing you wrote is ever lost

`AGENTS.md` and `CLAUDE.md` are merged, not overwritten. Only what sits
between the markers is replaced, and a file that has no markers yet is
**appended to**, never replaced.

So running `init` on a project with a long, hand-written `AGENTS.md` is safe,
and re-running it after an upgrade refreshes only the framework's block. When
nothing changed, the command says so and writes no file at all.

That property is what makes it reasonable to run from a post-install hook.

## What ships in the package

Beyond what `init` writes, the installed package carries three more things:

| Path | What it is |
| --- | --- |
| `dist/minstyle.classes.json` | The manifest — every name, its kind, family, parts, conflicts and canonical example |
| `docs/` | The offline reference, one Markdown file per block |
| `SKILL.md` | A skill file, block by block: what it is for, its complete class list, its syntax, its rules |

`SKILL.md` is the densest of the three — one section per block, listing the
whole vocabulary that block accepts:

```
## ms-card
Use: A self-contained block of related content. Accepts intent, size, variant…
Classes: ms-card, ms-card-actions, ms-card-body, … ms-cozy, ms-compact
Syntax: <article class="ms-card">…</article>
Rules: `ms-card-body` is required. one word per axis max. no compound names.
```

## One source, no drift

All of it — the manifest, the offline docs, `SKILL.md`, the text `init`
writes, and this website — is generated from **the compiled CSS**, read out of
the stylesheet's own syntax tree.

That is the property worth insisting on. A hand-written cheat sheet goes stale
the first time a block is renamed, and nothing catches it: the agent keeps
producing a name that no longer exists, and the failure stays silent. Here the
reference cannot describe a class the stylesheet does not define.

This site is held to the same rule. Its build fails if a single one of the 336
names is undocumented, if a `docUrl` points at an anchor that does not exist,
or if a block's axis table disagrees with the framework's own matrix.

## The loop

```bash
npm install minstyle.io
npx minstyle init                       # 1. the agent gets the vocabulary
# … the agent writes markup …
npx minstyle check "src/**/*.html"      # 2. the agent gets a verdict
```

Step 2 belongs in CI as well as in the agent's hands. It is exhaustive: when
it exits 0, no invented and no stale class remains anywhere in the tree.

## Writing your own context

If you maintain your own prompt or rules file, read the manifest rather than
copying a list by hand:

```bash
# every block name
node -e "console.log(require('minstyle.io/classes.json')
  .filter(e => e.kind === 'block').map(e => e.name).join('\n'))"
```

The package exports it under `minstyle.io/classes.json`, so it survives a
version bump. Anything you transcribe manually will not.
