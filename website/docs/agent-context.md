---
id: agent-context
title: Agent context
sidebar_label: Agent context
description: Set up Claude Code, Codex, GitHub Copilot, Cursor or any coding agent with minstyle.io — AGENTS.md, CLAUDE.md, Cursor rules, SKILL.md, llms.txt — and the check that catches invented classes.
keywords: [agents, AGENTS.md, CLAUDE.md, SKILL.md, llms.txt, skill, Claude Code, Codex, GitHub Copilot, Cursor rules, manifest, LLM, minstyle.io]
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

## Which file for which agent

| Your agent | In every session | Only when the task calls for it |
| --- | --- | --- |
| Claude Code | `CLAUDE.md`, which points at `AGENTS.md` | The [skill](#the-skill), in `.claude/skills` |
| Codex | `AGENTS.md` | The skill, in `.agents/skills` |
| GitHub Copilot | `AGENTS.md` | The skill, in either folder |
| Cursor | `.cursor/rules/minstyle.mdc` | |
| Any other agent that reads `AGENTS.md` | `AGENTS.md` | |

`npx minstyle.io init` writes all of them at once. For a chat that has no access
to your files, give it the address of [`llms.txt`](#on-the-web).

Copilot finds skills in different folders depending on where it runs: in VS
Code, its own documentation names `.github/skills`. If it doesn't see the skill
there, copy the folder to `.github/skills/minstyle-css`.

`init` is enough in most projects. Whatever the agent reads, ask it to run
`npx minstyle.io check` before it finishes: the files `init` writes already do.

## What `npx minstyle.io init` writes

Five files, at the root of your project:

### `AGENTS.md`

The convention most coding agents read, Codex and GitHub Copilot among them. It
gets the rules, the modifiers of each axis, every block with its purpose, and
where to find the rest, between markers:

```markdown
<!-- BEGIN:minstyle-agent-rules -->
## minstyle.io

This project uses minstyle.io: semantic CSS classes drawn from a finite,
enumerable vocabulary. Never invent one — `ms-btn-primary` does not exist,
`ms-btn ms-primary` does.
…
- Intent: `ms-primary` `ms-success` `ms-warning` `ms-danger` `ms-info` `ms-gradient`
…
- `ms-badge`: A short static label: a count, a state, a tag. Accepts intent, size…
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

### The skill

`SKILL.md`, written twice: in `.claude/skills/minstyle-css/` for Claude Code, and
in `.agents/skills/minstyle-css/` for Codex. The difference with `AGENTS.md` is
when it is read. `AGENTS.md` is in the context of every session. A skill is
loaded only when the task calls for it, here writing or editing markup, so it
can go further.

It opens with the usual mistakes, each next to its fix:

```
A compound name
- Wrong: <button class="ms-btn-primary">Save</button>
- Right: <button class="ms-btn ms-primary">Save</button>
```

Then one section per block, with everything that block accepts:

```
## ms-card
Use: A self-contained block of related content. Accepts intent, size, variant…
Classes: ms-card, ms-card-actions, ms-card-body, … ms-cozy, ms-compact
Syntax: <article class="ms-card">…</article>
Rules: `ms-card-body` is required. one word per axis max. no compound names.
```

Both copies are owned by minstyle too. Put your own rules in another skill, or in
`AGENTS.md`.

## Nothing you wrote is ever lost

`AGENTS.md` and `CLAUDE.md` are merged, not overwritten. Only what sits
between the markers is replaced, and a file that has no markers yet is
**appended to**, never replaced.

So running `init` on a project with a long, hand-written `AGENTS.md` is safe,
and re-running it after an upgrade refreshes only the framework's block. When
nothing changed, the command says so and writes no file at all.

That property is what makes it reasonable to run from a post-install hook.

## What ships in the package

Beyond what `init` writes, the installed package carries two more things:

| Path | What it is |
| --- | --- |
| `dist/minstyle.classes.json` | The manifest — every name, its kind, family, parts, conflicts and canonical example |
| `docs/` | The offline reference, one Markdown file per block |

## On the web

The same content is served by this site, for an agent that has no access to
your project:

| Address | What it is |
| --- | --- |
| <a href="/llms.txt" target="_blank">`/llms.txt`</a> | The index: every page, with a one-line description |
| <a href="/llms-full.txt" target="_blank">`/llms-full.txt`</a> | The whole documentation in one Markdown file |
| <a href="/minstyle.classes.json" target="_blank">`/minstyle.classes.json`</a> | The manifest |

They describe the version this site documents. In a project, prefer the files
of the installed package: they describe the version you have.

## One source, no drift

All of it — the manifest, the offline docs, `SKILL.md`, the text `init`
writes, and this website — is generated from **the compiled CSS**, read out of
the stylesheet's own syntax tree.

That is the property worth insisting on. A hand-written cheat sheet goes stale
the first time a block is renamed, and nothing catches it: the agent keeps
producing a name that no longer exists, and the failure stays silent. Here the
reference cannot describe a class the stylesheet does not define.

This site is held to the same rule. Its build fails if a single one of the 350
names is undocumented, if a `docUrl` points at an anchor that does not exist,
or if a block's axis table disagrees with the framework's own matrix.

## The loop

```bash
npm install minstyle.io
npx minstyle.io init                       # 1. the agent gets the vocabulary
# … the agent writes markup …
npx minstyle.io check "src/**/*.html"      # 2. the agent gets a verdict
```

Step 2 belongs in CI as well as in the agent's hands. When
it exits 0, no invented and no stale class remains among the names it could
read: those [built at run time](./cli.md#what-it-reads) are counted, not checked.
It judges class names, not the rendered page.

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
