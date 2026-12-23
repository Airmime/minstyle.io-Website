/* Documentation coverage.
 *
 * The framework ships a finite class space — that is its whole premise — so
 * "is the documentation complete?" is a question with a mechanical answer.
 * This script asks it: every entry of the manifest must appear on the page
 * that claims it, and every `docUrl` the manifest hands out must land on an
 * anchor that exists.
 *
 * It also checks the one thing the manifest cannot: the block x axes matrix.
 * That table is not derivable from the CSS — it lives in `tools/grammar.mjs`
 * in the framework repo — and MS005, the rule that would enforce it, is not
 * implemented in the validator. So the documentation is the only place it is
 * verified, and this is where that verification happens.
 *
 * Exit 1 on any gap, 2 if the framework repo is not next door.
 */
import {readFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');
const framework = join(site, '..', '..', 'minstyle.io');

const manifestPath = join(site, 'static', 'minstyle.classes.json');
if (!existsSync(manifestPath)) {
  console.error(`Manifest not found at ${manifestPath} — run \`npm run sync:css\` first.`);
  process.exit(2);
}
const grammarPath = join(framework, 'tools', 'grammar.mjs');
if (!existsSync(grammarPath)) {
  console.error(`Framework repo not found at ${framework} — the axis matrix lives there.`);
  process.exit(2);
}

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const {MATRIX, AXES, allowedWords} = await import(grammarPath);

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : null);
const docs = join(site, 'docs');
const sidebars = read(join(site, 'sidebars.ts')) ?? '';

const problems = [];
const fail = (group, message) => problems.push({group, message});

/* Where each kind of entry is documented. Blocks get a page of their own;
   everything else lands on one of three reference pages. */
const pageOf = (name) => join(docs, 'blocks', `${name}.mdx`);
const axesPage = read(join(docs, 'axes.mdx'));
const utilitiesPage = read(join(docs, 'utilities.md'));

const blocks = manifest.filter((e) => e.kind === 'block');
const parts = manifest.filter((e) => e.kind === 'part');
const modifiers = manifest.filter((e) => e.kind === 'modifier');
const utilities = manifest.filter((e) => e.kind === 'utility');

/* 1. One page per block, wired into the sidebar. */
const blockPages = new Map();
for (const block of blocks) {
  const source = read(pageOf(block.name));
  if (source === null) {
    fail('blocks', `${block.name} — no page at docs/blocks/${block.name}.mdx`);
    continue;
  }
  blockPages.set(block.name, source);
  if (!sidebars.includes(`blocks/${block.name}`)) {
    fail('sidebar', `${block.name} — page exists but is not listed in sidebars.ts`);
  }
}

/* 2. Every part named on the page of the block that owns it. A part is not
      documentation-optional: it is the only way the block renders at all. */
for (const part of parts) {
  const owner = part.requires[0];
  const source = blockPages.get(owner);
  if (source === undefined) continue; // already reported as a missing page
  if (!source.includes(part.name)) {
    fail('parts', `${part.name} — never mentioned on the ${owner} page`);
  }
}

/* 3. Modifiers on the axes page, utilities on the utilities page. Whole-word
      match: `ms-p-1` must not be satisfied by `ms-p-10` sitting in the text. */
const mentions = (source, name) =>
  source !== null && new RegExp(`${name}(?![a-z0-9-])`).test(source);

for (const modifier of modifiers) {
  if (!mentions(axesPage, modifier.name)) {
    fail('axes', `${modifier.name} — not on docs/axes.mdx`);
  }
}
for (const utility of utilities) {
  if (!mentions(utilitiesPage, utility.name)) {
    fail('utilities', `${utility.name} — not on docs/utilities.md`);
  }
}

/* 4. Every docUrl anchor resolves. These are absolute URLs inside a JSON
      file, so Docusaurus's own `onBrokenAnchors` never sees them. */
const anchorsOf = (source) => {
  const found = new Set();
  for (const [, explicit] of source.matchAll(/\{#([a-z0-9-]+)\}/g)) found.add(explicit);
  for (const [, heading] of source.matchAll(/^#{2,6}\s+(.+)$/gm)) {
    if (/\{#/.test(heading)) continue; // explicit id wins, already collected
    found.add(
      heading
        .replace(/`/g, '')
        .trim()
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-'),
    );
  }
  return found;
};

const pageForUrl = (path) => {
  const candidates = [`${path}.mdx`, `${path}.md`, join(path, 'index.md'), join(path, 'index.mdx')];
  for (const candidate of candidates) {
    const source = read(join(docs, candidate.replace(/^\/docs\//, '')));
    if (source !== null) return source;
  }
  return null;
};

const anchorCache = new Map();
for (const entry of manifest) {
  if (!entry.docUrl?.includes('#')) continue;
  const url = new URL(entry.docUrl);
  const path = url.pathname;
  const anchor = url.hash.slice(1);
  if (!anchorCache.has(path)) {
    const source = pageForUrl(path);
    anchorCache.set(path, source === null ? null : anchorsOf(source));
  }
  const anchors = anchorCache.get(path);
  if (anchors === null) {
    fail('anchors', `${entry.name} — docUrl points at ${path}, which has no page`);
  } else if (!anchors.has(anchor)) {
    fail('anchors', `${entry.name} — docUrl anchor #${anchor} does not exist on ${path}`);
  }
}

/* 5. The axis table on each block page matches the matrix, word for word.
      `ms-disabled` is allowed anywhere on top: it deliberately escapes the
      matrix, since it applies to any node. */
const axisTableOf = (source) => {
  const section = source.split(/^##\s+Axes\s*$/m)[1];
  if (section === undefined) return null;
  const table = section.split(/^##\s/m)[0];
  const rows = new Map();
  for (const [, axis, values] of table.matchAll(/^\|\s*(\w+)\s*\|([^|]*)\|/gm)) {
    if (axis === 'Axis') continue;
    rows.set(axis, new Set([...values.matchAll(/`(ms-[a-z0-9-]+)`/g)].map((m) => m[1])));
  }
  return rows;
};

for (const [name, source] of blockPages) {
  const documented = axisTableOf(source);
  const expected = MATRIX[name] ?? {};
  const applicable = Object.keys(AXES).filter((axis) => allowedWords(name, axis).length > 0);

  if (documented === null) {
    if (applicable.length > 0) fail('matrix', `${name} — no "## Axes" section, but ${applicable.length} axes apply`);
    continue;
  }
  for (const axis of applicable) {
    const words = new Set(allowedWords(name, axis).map((w) => `ms-${w}`));
    const listed = documented.get(axis);
    if (listed === undefined) {
      fail('matrix', `${name} — axis ${axis} applies but is missing from the table`);
      continue;
    }
    for (const word of words) {
      if (!listed.has(word)) fail('matrix', `${name} / ${axis} — ${word} accepted by the matrix, absent from the table`);
    }
    for (const word of listed) {
      if (!words.has(word) && word !== 'ms-disabled') {
        fail('matrix', `${name} / ${axis} — ${word} documented, but the matrix does not accept it`);
      }
    }
  }
  for (const axis of documented.keys()) {
    if (!applicable.includes(axis) && Object.keys(AXES).includes(axis)) {
      fail('matrix', `${name} — axis ${axis} documented, but does not apply to this block`);
    }
  }
}

/* Report. Grouped, because a missing page cascades into a dozen missing
   parts and reading them one by one teaches nothing. */
const counts = {
  blocks: blocks.length,
  parts: parts.length,
  modifiers: modifiers.length,
  utilities: utilities.length,
};
const total = manifest.length;

if (problems.length === 0) {
  console.log(
    `coverage  ${total}/${total} documented ` +
      `(${counts.blocks} blocks, ${counts.parts} parts, ${counts.modifiers} modifiers, ${counts.utilities} utilities)`,
  );
  process.exit(0);
}

const groups = new Map();
for (const {group, message} of problems) {
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(message);
}
for (const [group, messages] of groups) {
  console.error(`\n${group} (${messages.length})`);
  for (const message of messages.slice(0, 40)) console.error(`  ${message}`);
  if (messages.length > 40) console.error(`  … and ${messages.length - 40} more`);
}
console.error(`\ncoverage  ${problems.length} gaps across ${groups.size} categories`);
process.exit(1);
