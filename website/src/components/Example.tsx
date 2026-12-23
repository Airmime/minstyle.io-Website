import type {ReactNode} from 'react';
import CodeBlock from '@theme/CodeBlock';

/**
 * A documentation example: the rendering, then its HTML.
 *
 * Replaces @docusaurus/theme-live-codeblock, which V2 of the site used through
 * ```jsx live blocks. Two reasons not to bring it back: it required writing
 * invalid JSX (`class=` instead of `className=`) to show honest HTML, and the
 * site's CSS targeted its hashed classes, which change with every version.
 *
 * Here the HTML is a string: exactly what the user will copy, and what
 * `npx minstyle check` will read.
 *
 * The <div className="doc-demo"> is not decorative: it breaks the direct-child
 * relationship of `.markdown > p`, which would otherwise override the `ms-*`
 * blocks.
 *
 * The prefix is `doc-`, not `ms-`: the framework's prefix is reserved for its
 * finite vocabulary, and `npx minstyle check` — run against this site's
 * build — rightly flags any `ms-*` class outside it.
 */
export default function Example({html}: {html: string}): ReactNode {
  const source = html.trim();
  return (
    <div className="doc-example">
      <div className="doc-demo" dangerouslySetInnerHTML={{__html: source}} />
      <CodeBlock language="html">{source}</CodeBlock>
    </div>
  );
}
