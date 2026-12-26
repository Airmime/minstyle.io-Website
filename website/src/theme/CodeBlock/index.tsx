import type {ReactNode} from 'react';
import CodeBlock from '@theme-original/CodeBlock';
import type CodeBlockType from '@theme/CodeBlock';
import type {WrapperProps} from '@docusaurus/types';
import ArchivedExample from '@site/src/components/ArchivedExample';

type Props = WrapperProps<typeof CodeBlockType> & {live?: boolean};

/**
 * Wrapper around the code block, for the archived versions of the docs only.
 *
 * Their examples are written as ```html live fences, which V2 of the site fed
 * to @docusaurus/theme-live-codeblock. The fences are kept as they were, and
 * rendered here by `ArchivedExample`. `hide-source` renders without the code.
 *
 * The current docs do not use `live`: their examples go through `<Example>`.
 */
export default function CodeBlockWrapper({live, ...props}: Props): ReactNode {
  if (!live) return <CodeBlock {...props} />;
  const hideSource = props.metastring?.split(' ').includes('hide-source');
  return (
    <div className="doc-example">
      <ArchivedExample html={String(props.children)} />
      {!hideSource && <CodeBlock {...props} />}
    </div>
  );
}
