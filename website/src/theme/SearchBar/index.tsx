import {useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {useActiveVersion} from '@docusaurus/plugin-content-docs/client';

type Section = {
  url: string;
  title: string;
  excerpt: string;
  weighted_locations: {balanced_score: number}[];
};
type Page = {meta: {title: string}; sub_results: Section[]};
type Pagefind = {
  init(): Promise<void>;
  search(query: string): Promise<{results: {data(): Promise<Page>}[]}>;
};
type Results = {query: string; pages: Page[]} | 'unavailable' | null;

const PAGES = 10;
const SECTIONS = 2;
const ROWS = 8;
const DEBOUNCE = 150;

const score = (section: Section) =>
  section.weighted_locations.reduce((sum, {balanced_score}) => sum + balanced_score, 0);
const best = (sections: Section[]) => [...sections].sort((a, b) => score(b) - score(a));

/**
 * The search field, in the navbar. The index comes from `scripts/search.mjs`:
 * one per docs version, loaded on the first search and not before.
 */
export default function SearchBar(): ReactNode {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const run = useRef(0);
  const [results, setResults] = useState<Results>(null);
  // Outside the docs, on the home page, there is no active version.
  const version = useActiveVersion(undefined)?.name ?? 'current';
  const isMac = useIsBrowser() && /Mac|iPhone|iPad/.test(navigator.platform);

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.select();
  };

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      open();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const search = async () => {
    const current = ++run.current;
    const query = input.current?.value.trim();
    if (!query) return setResults(null);
    await new Promise((resolve) => setTimeout(resolve, DEBOUNCE));
    if (current !== run.current) return;
    try {
      const pagefind: Pagefind = await import(
        /* webpackIgnore: true */ `/pagefind/${version}/pagefind.js`
      );
      await pagefind.init();
      const {results: found} = await pagefind.search(query);
      const pages = await Promise.all(found.slice(0, PAGES).map((page) => page.data()));
      if (current === run.current) setResults({query, pages});
    } catch {
      if (current === run.current) setResults('unavailable');
    }
  };

  // Another version, another index: the results on screen are no longer its own.
  useEffect(() => {
    void search();
  }, [version]);

  const shown = results === 'unavailable' ? null : results;

  // The arrows go through the field and the results, Enter opens the first one.
  const onKeyDown = (event: KeyboardEvent) => {
    const links = [...dialog.current!.querySelectorAll('a')];
    if (event.key === 'Enter' && event.target === input.current) {
      // Not while the results on screen are those of an earlier query.
      if (shown?.query === input.current?.value.trim()) links[0]?.click();
      return;
    }
    const step = {ArrowDown: 1, ArrowUp: -1}[event.key];
    if (!step) return;
    event.preventDefault();
    const stops = [input.current!, ...links];
    stops[stops.indexOf(document.activeElement as HTMLAnchorElement) + step]?.focus();
  };

  // Pagefind ranks pages by how often they hold the word. What is ranked here is
  // the sections, on a score that favors headings: the one named after the word
  // comes first, whatever its page.
  const rows = best(
    (shown?.pages ?? []).flatMap(({meta, sub_results}) =>
      best(sub_results)
        .slice(0, SECTIONS)
        .map((section) => ({
          ...section,
          title: section.title === meta.title ? meta.title : `${meta.title} › ${section.title}`,
        })),
    ),
  ).slice(0, ROWS);

  let status = '';
  if (results === 'unavailable') status = 'The search index could not be loaded.';
  else if (shown && !rows.length) status = `No results for “${shown.query}”.`;
  else if (shown) status = `${rows.length} results`;

  return (
    <>
      <button className="search-open" type="button" aria-label="Search" aria-haspopup="dialog" onClick={open}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.9-3.9" />
        </svg>
        <span>Search</span>
        <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>
      <dialog
        className="ms-dialog ms-lg search"
        aria-label="Search the docs"
        ref={dialog}
        onKeyDown={onKeyDown}
        // The backdrop belongs to the dialog itself, not to what it holds.
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}>
        <div className="ms-field search-field">
          <input
            ref={input}
            type="search"
            aria-label="Search the docs"
            placeholder="A class, a block, a question"
            autoComplete="off"
            spellCheck={false}
            onChange={search}
          />
        </div>
        <div className="ms-dialog-body">
          <p className={rows.length ? 'ms-sr-only' : 'search-status'} role="status">
            {status}
          </p>
          {rows.length > 0 && (
            <ul className="ms-list ms-ghost">
              {rows.map((row) => (
                <li key={row.url}>
                  <Link className="ms-list-link" to={row.url} onClick={() => dialog.current?.close()}>
                    <span className="ms-list-title">{row.title}</span>
                    {/* Pagefind escapes the text: `<mark>` is its only tag. */}
                    <span className="ms-list-meta" dangerouslySetInnerHTML={{__html: row.excerpt}} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
