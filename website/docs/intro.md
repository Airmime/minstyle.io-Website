---
id: intro
title: Introduction to a simple, lightweight CSS framework
sidebar_label: Introduction
description: "minstyle.io is a simple, lightweight and open source CSS framework: 41 semantic components, dark mode, no JavaScript, and a CLI that checks your classes."
keywords: [CSS framework, agent-native, coding agents, semantic classes, minstyle.io]
---

# minstyle.io

minstyle.io is a simple, lightweight and open source CSS framework: 41 semantic
components and dark mode in one 15 kB stylesheet (gzipped).

Its **class vocabulary is finite**: 350 names, all of them documented, all of
them checkable. No JavaScript at load time, no build step on your side.

## The problem it solves

An invented class name is a silent failure. The HTML stays valid, no error is
raised, nothing appears in the console — the element simply renders wrong.

That failure mode is rare when a human writes the markup and knows the
framework. It is common when a coding agent writes it: the agent has seen a
hundred CSS frameworks in training and will confidently reach for
`ms-btn-primary`, which looks exactly like a name this framework would use, and
does not exist.

minstyle.io is built so that this failure can be caught:

- the class space is **finite**, so it can be enumerated;
- because it can be enumerated, it can be **validated** — `npx minstyle.io check`
  exits non-zero on any class that does not exist;
- because it is validated, the agent gets a **feedback loop** instead of a
  silent wrong render.

The list ships with the framework, so the check needs no configuration, and it
reads plain HTML as well as JSX, Vue or Twig.

## Set your agent up

```bash
npm install minstyle.io
npx minstyle.io init     # sets up Claude Code, Codex, Copilot and Cursor
npx minstyle.io check    # tells the agent what it got wrong
```

The documentation as Markdown and a JSON manifest ship in the same package.
[Agent context](./agent-context.md) says which file each agent reads.

## What it is not

It is not a component library — there is no JavaScript, no React, no runtime.
It is not a design system you configure at build time — there is no build step
to run. It is one CSS file and a CLI.

## Where to go next

| You want to | Read |
| --- | --- |
| Get it into a project | [Install](./install.md) |
| Understand how the class names compose | [Grammar](./grammar.mdx) |
| See the twenty-six modifiers | [Axes](./axes.mdx) |
| Browse the forty-one blocks | [Blocks](./blocks/index.md) |
| Find a utility class | [Utilities](./utilities.md) |
| Know what is styled without a class | [Without a class](./base.md) |
| Change the brand colour or the dark mode | [Theming](./theming.md) |
| Set your agent up | [Agent context](./agent-context.md) |
| Run the validator | [CLI](./cli.md) |
| Move an existing V2 project | [V2 → V3](./migration.md) |
