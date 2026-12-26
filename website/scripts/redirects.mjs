/* Every address `static/_redirects` sends to must exist in the build, anchor
 * included, and no page may sit at an address it sends away from: Netlify
 * would serve the page. `docusaurus serve` ignores the file, so nothing else
 * notices.
 *
 * Exit 1 on any problem. */
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const build = fileURLToPath(new URL('../build', import.meta.url));
const page = (path) => join(build, `${path}.html`);

const rules = readFileSync(join(build, '_redirects'), 'utf8')
  .split('\n')
  .filter((line) => line && !line.startsWith('#'))
  .map((line) => line.split(/\s+/));

const problems = [];
const seen = new Set();
for (const [from, to] of rules) {
  if (seen.has(from)) problems.push(`${from} — listed twice`);
  seen.add(from);
  if (from.endsWith('/*')) {
    if (!existsSync(join(build, to.replace('/:splat', '')))) problems.push(`${from} — nothing under ${to}`);
    continue;
  }
  if (existsSync(page(from))) problems.push(`${from} — a page exists at this address`);
  const [path, anchor] = to.split('#');
  if (!existsSync(page(path))) problems.push(`${from} — ${path} does not exist`);
  else if (anchor && !new RegExp(`id="?${anchor}["\\s>]`).test(readFileSync(page(path), 'utf8'))) {
    problems.push(`${from} — no #${anchor} on ${path}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${rules.length} redirects, every target exists.`);
