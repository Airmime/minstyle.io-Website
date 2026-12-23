import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Layout from '@theme-original/DocItem/Layout';
import type LayoutType from '@theme/DocItem/Layout';
import type {WrapperProps} from '@docusaurus/types';

type Props = WrapperProps<typeof LayoutType>;

/**
 * Wrapper around the doc page layout, for one thing only: the JSON-LD.
 *
 * Docusaurus already emits the `BreadcrumbList`; what it does not emit is what
 * the page is. `TechArticle` says so, and it is the type that actually matches
 * a technical reference page — not `Article`, which implies a dated
 * publication.
 *
 * A wrapper rather than `headTags` in the config: the title, description and
 * URL change on every page, and `headTags` is global. And SSR rather than a
 * clientModule: structured markup added after hydration is seen by no one.
 */
export default function LayoutWrapper(props: Props): ReactNode {
  const {metadata, frontMatter} = useDoc();
  const {siteConfig} = useDocusaurusContext();
  const url = `${siteConfig.url}${metadata.permalink}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: metadata.title,
    description: metadata.description,
    url,
    mainEntityOfPage: {'@type': 'WebPage', '@id': url},
    inLanguage: 'en',
    keywords: (frontMatter.keywords as string[] | undefined)?.join(', '),
    isPartOf: {
      '@type': 'TechArticle',
      name: 'minstyle.io documentation',
      url: `${siteConfig.url}/docs/intro`,
    },
    about: {
      '@type': 'SoftwareApplication',
      name: 'minstyle.io',
      applicationCategory: 'DeveloperApplication',
    },
    author: {'@type': 'Organization', name: 'minstyle.io'},
    ...(metadata.lastUpdatedAt
      ? {dateModified: new Date(metadata.lastUpdatedAt * 1000).toISOString()}
      : {}),
  };

  return (
    <>
      <Head>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Head>
      <Layout {...props} />
    </>
  );
}
