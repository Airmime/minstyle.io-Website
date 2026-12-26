import type {ReactNode} from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc, useDocsVersion} from '@docusaurus/plugin-content-docs/client';

/**
 * The page's title, with the version on the frozen ones: "Button (V2)" and
 * "CSS button (ms-btn)" are two different results in a search engine.
 */
export default function DocItemMetadata(): ReactNode {
  const {metadata, frontMatter, assets} = useDoc();
  const {version, isLast} = useDocsVersion();
  return (
    <PageMetadata
      title={isLast ? metadata.title : `${metadata.title} (V${version[0]})`}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  );
}
