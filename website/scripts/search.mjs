import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import * as pagefind from 'pagefind';

/* The search index, made from the built pages: `npm run build` runs it last.
 *
 * One index per docs version, in `build/pagefind/<version>/`: a V3 search must
 * not answer with a V2 class name. The browser only fetches the parts of an
 * index that match what is typed.
 */

const BUILD = join(import.meta.dirname, '../build');

const check = ({errors, ...rest}) => {
  if (errors.length) throw new Error(errors.join('\n'));
  return rest;
};

const versions = {};
for (const name of readdirSync(join(BUILD, 'docs'), {recursive: true}).sort()) {
  if (!name.endsWith('.html')) continue;
  const file = join('docs', name);
  const content = readFileSync(join(BUILD, file), 'utf8');
  // The old addresses of the archived versions are redirects, with no content.
  if (!content.includes('theme-doc-markdown')) continue;
  const url = `/${file.replaceAll('\\', '/').replace(/(\/index)?\.html$/, '')}`;
  const version = url.match(/^\/docs\/(\d[^/]*)\//)?.[1] ?? 'current';
  // Without a space between them, the cells of a table read as one word.
  (versions[version] ??= []).push({url, content: content.replace(/<t[dh][ >]/g, ' $&')});
}

for (const [version, pages] of Object.entries(versions)) {
  const {index} = check(
    await pagefind.createIndex({
      rootSelector: '.theme-doc-markdown',
      // The rendered examples: their text is filler, and their code follows.
      // The manifest entry, in JSON, repeats the page.
      excludeSelectors: ['.doc-demo', '.doc-archived', '.hash-link', '.language-json'],
    }),
  );
  for (const page of pages) check(await index.addHTMLFile(page));
  check(await index.writeFiles({outputPath: join(BUILD, 'pagefind', version)}));
  console.log(`search    ${version}: ${pages.length} pages`);
}
await pagefind.close();
