import type {ReactNode} from 'react';
import CodeBlock from '@theme/CodeBlock';

/**
 * A documentation example: the rendering, then its HTML.
 *
 * The HTML is a string: exactly what the user will copy, and what
 * `npx minstyle.io check` will read.
 *
 * The <div className="doc-demo"> is not decorative: it breaks the direct-child
 * relationship of `.markdown > p`, which would otherwise override the `ms-*`
 * blocks.
 *
 * The prefix is `doc-`, not `ms-`: the framework's prefix is reserved for its
 * finite vocabulary, and `npx minstyle.io check` — run against this site's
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
