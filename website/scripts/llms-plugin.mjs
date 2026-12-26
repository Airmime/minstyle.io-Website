import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';

/* llms.txt / llms-full.txt — the documentation, served as text.
 *
 * The reason this exists is the same one the whole project rests on: a model
 * that has to guess a class name invents one. Handing it the documentation as
 * plain Markdown, at a stable address, removes the guess — and unlike a
 * scrape of the rendered HTML, what it reads here is the source these pages
 * were built from.
 *
 * `llms.txt` is the index: every page, with the one-line description from its
 * front matter. `llms-full.txt` is the whole corpus concatenated, front
 * matter stripped and the JSX imports removed, for a model that can take it
 * in one go.
 *
 * Both are written at `postBuild`, from `docs/` rather than from the built
 * HTML: the Markdown is what a model reads best, and it is already the
 * canonical form here.
 */

const ORDER = [
  'intro', 'install', 'examples/index',
  'examples/dashboard', 'examples/analytics',
  'examples/assistant', 'examples/members',
  'examples/settings', 'examples/sign-in',
  'examples/pricing', 'examples/landing-page',
  'grammar', 'axes',
  'agent-context', 'cli',
  'blocks/index', 'utilities', 'base', 'theming', 'migration',
];

const frontMatter = (source) => {
  const match = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return [{}, source];
  const meta = {};
  for (const [, key, value] of match[1].matchAll(/^(\w+):\s*(.+)$/gm)) {
    meta[key] = value.trim().replace(/^["']|["']$/g, '');
  }
  return [meta, source.slice(match[0].length)];
};

/* An `import` line and a `<Example html={`…`} />` block are build machinery,
   not content. The HTML inside the example is kept — it is the markup the
   reader came for — and the wrapper around it goes. A `<PageExample name="…" />`
   gives way to the file it shows. */
const plain = (body, examples) =>
  body
    .replace(/^import\s+.+\n/gm, '')
    .replace(/<Example\s+html=\{`([\s\S]*?)`\}\s*\/>/g, (_, html) =>
      `\`\`\`html\n${html.trim()}\n\`\`\``)
    .replace(/<PageExample\s+name="([\w-]+)"\s*\/>/g, (_, name) =>
      `\`\`\`html\n${readFileSync(join(examples, `${name}.html`), 'utf8').trim()}\n\`\`\``)
    .replace(/\\\{#([a-z0-9-]+)\}/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export default function llmsPlugin(context) {
  const {siteDir, siteConfig} = context;
  const docs = join(siteDir, 'docs');

  return {
    name: 'minstyle-llms-txt',

    async postBuild({outDir}) {
      const read = (id) => {
        for (const ext of ['.mdx', '.md']) {
          const path = join(docs, id + ext);
          if (existsSync(path)) return readFileSync(path, 'utf8');
        }
        return null;
      };

      /* Every block page, alphabetically, after the pages listed in ORDER. */
      const manifest = JSON.parse(
        readFileSync(join(siteDir, 'static', 'minstyle.classes.json'), 'utf8'),
      );
      const blocks = manifest
        .filter((e) => e.kind === 'block')
        .map((e) => `blocks/${e.name}`)
        .sort();

      const ids = [...ORDER, ...blocks];
      const pages = [];
      for (const id of ids) {
        const source = read(id);
        if (source === null) continue;
        const [meta, body] = frontMatter(source);
        const slug = id.replace(/\/index$/, '');
        pages.push({
          id,
          url: `${siteConfig.url}/docs/${slug}`,
          title: meta.title ?? id,
          description: meta.description ?? '',
          body: plain(body, join(siteDir, 'static', 'examples')),
        });
      }

      const count = (kind) => manifest.filter((e) => e.kind === kind).length;
      const header =
        `# ${siteConfig.title}\n\n` +
        `> A simple, lightweight and open source (MIT) CSS framework with dark mode. ` +
        `A finite class vocabulary of ${manifest.length} names — ` +
        `${count('block')} blocks, ${count('part')} parts, ${count('modifier')} modifiers, ` +
        `${count('utility')} utilities — with a validator ` +
        `(\`npx minstyle.io check\`) that exits non-zero on any name outside it. ` +
        `No runtime JavaScript, no build step.\n\n` +
        `Never invent a class name: \`ms-btn-primary\` does not exist, ` +
        `\`ms-btn ms-primary\` does. The complete machine-readable vocabulary ` +
        `is at ${siteConfig.url}/minstyle.classes.json\n\n`;

      const index =
        header +
        '## Documentation\n\n' +
        pages
          .filter((p) => !p.id.startsWith('blocks/ms-'))
          .map((p) => `- [${p.title}](${p.url}): ${p.description}`)
          .join('\n') +
        '\n\n## Blocks\n\n' +
        pages
          .filter((p) => p.id.startsWith('blocks/ms-'))
          .map((p) => `- [${p.title}](${p.url}): ${p.description}`)
          .join('\n') +
        '\n\n## Optional\n\n' +
        `- [Full documentation, one file](${siteConfig.url}/llms-full.txt)\n` +
        `- [Class manifest, JSON](${siteConfig.url}/minstyle.classes.json)\n`;

      const full =
        header +
        pages
          .map((p) => `<!-- ${p.url} -->\n\n${p.body}`)
          .join('\n\n---\n\n') +
        '\n';

      writeFileSync(join(outDir, 'llms.txt'), index);
      writeFileSync(join(outDir, 'llms-full.txt'), full);
      console.log(
        `[minstyle-llms-txt] llms.txt (${pages.length} pages) · ` +
          `llms-full.txt (${Math.round(full.length / 1024)} kB)`,
      );
    },
  };
}
