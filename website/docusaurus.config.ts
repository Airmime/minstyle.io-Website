import {join} from 'node:path';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes as prismThemes, type PrismTheme} from 'prism-react-renderer';
import llmsPlugin from './scripts/llms-plugin.mjs';

/**
 * TODO: minstyle.io 3 is not on npm yet.
 * Until then, `static/css/minstyle.min.css` is a versioned copy, refreshed by
 * `npm run sync:css`. On release day: serve the package's file, then delete
 * the copy and the script.
 *
 * It is declared in `stylesheets` and not in `theme.customCss`, so it is served
 * as is from static/ without going through the bundler. This matters:
 * Docusaurus's CSS minifier rewrites `oklch(from …)` into an invalid form, and
 * the framework relies on it to derive a label's color from its own fill. Once
 * bundled, every label on a flat fill would lose its color. The file
 * is already minified upstream: another pass through the pipeline gains
 * nothing.
 */

/**
 * A Prism theme with some of its colors replaced, on the site's own background.
 * The background has to be set here: Docusaurus writes it inline on each block,
 * where a stylesheet can't reach it. It is the value of `--ms-bg-subtle` and not
 * the variable: the built HTML always carries the light theme, and until the
 * scripts run a dark background would make its text unreadable.
 */
const codeTheme = (
  theme: PrismTheme,
  backgroundColor: string,
  colors: Record<string, string>,
): PrismTheme => ({
  plain: {...theme.plain, backgroundColor},
  styles: theme.styles.map((entry) => ({
    ...entry,
    style: {...entry.style, color: colors[entry.style.color ?? ''] ?? entry.style.color},
  })),
});

const config: Config = {
  title: 'minstyle.io',
  tagline: 'The minimal CSS framework built for coding agents',
  favicon: 'img/favicon.svg',

  url: 'https://minstyle.io',
  baseUrl: '/',

  organizationName: 'Airmime',
  // The site's own repository, not the framework's.
  projectName: 'minstyle.io-Website',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  future: {
    v4: true,
    faster: true,
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    // LAYER ORDER, set before any stylesheet is parsed.
    //
    // Docusaurus 3.10 puts Infima and its theme in `docusaurus.*` layers;
    // minstyle has its own, `ms.*`. With two sets of layers, order decides,
    // and it wins over specificity.
    //
    // Our stylesheets are served from static/, so they load before the bundle:
    // without this line, `ms` would be declared first, hence ranked below, and
    // the theme would repaint the framework's blocks. This puts it back on top:
    // the framework must render here exactly as it does for its users — this is
    // the showcase.
    //
    // What the theme loses is restored in custom.css, unlayered and therefore
    // above both sets — a finite scope: navbar, sidebar, table of contents,
    // breadcrumbs, footer. The other way round, every block would
    // have needed fixing one by one.
    //
    // The two sets do not interleave, and that is a property of the language,
    // not a limitation here: sorting starts with the root layer, so declaring
    // `ms.base, docusaurus.infima, ms.components` would still rank all of
    // `ms.*` on one side.
    {
      tagName: 'style',
      attributes: {},
      innerHTML:
        '@layer docusaurus.infima,docusaurus.theme-common,docusaurus.theme-classic,docusaurus.core,' +
        'ms.reset,ms.tokens,ms.base,ms.layout,ms.elements,ms.components,ms.axes,ms.utilities;',
    },
    // THE THEME BRIDGE. Docusaurus sets `data-theme` on <html>; minstyle reads
    // `data-ms-theme`, and falls back to prefers-color-scheme when the
    // attribute is absent. This script mirrors one into the other.
    //
    // It deliberately does not read localStorage: Docusaurus 3.10 stores the
    // choice there under a versioned key (`theme-c23` to date), which we do not
    // want to hard-code. It reads the attribute Docusaurus has just set, in the
    // <head> and before first paint — so no flash — then an observer follows
    // the toggle for the rest of the page's life. Nothing to do on the React
    // side: this is also why there is no clientModule for it, which would only
    // start after hydration.
    {
      tagName: 'script',
      attributes: {},
      innerHTML: `(function(){var r=document.documentElement;function s(){var t=r.getAttribute('data-theme');t?r.setAttribute('data-ms-theme',t):r.removeAttribute('data-ms-theme')}s();new MutationObserver(s).observe(r,{attributes:true,attributeFilter:['data-theme']})})()`,
    },
  ],

  // Served from static/, outside the bundler, and in this order.
  //
  // Docusaurus's CSS minifier rewrites every `oklch()` color to hex — shorter,
  // and usually harmless. Not here: the framework derives a label's color from
  // its own fill with `oklch(from var(--_i) …)`, and that substitution fails
  // once `--_i` has been reduced to a hex. The label would lose its color and
  // inherit the link's.
  //
  // design.css does the same on the home page, so it bypasses the pipeline too.
  // Both are already in their final form; another pass would gain them nothing.
  stylesheets: ['/css/minstyle.min.css', '/css/design.css'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/Airmime/minstyle.io-Website/tree/master/website/',
          // V3 is `docs/`, served at /docs. V2 and V1 are frozen copies, served
          // at /docs/2.0.2 and /docs/1.1.0. No version badge: V3 pages do not
          // need one, and the banner of the others already names the version.
          lastVersion: 'current',
          versions: {
            current: {label: '3.x', badge: false},
            '2.0.2': {banner: 'unmaintained', badge: false},
            // Out of search engines: V2 and V3 answer the same questions.
            '1.1.0': {banner: 'unmaintained', badge: false, noIndex: true},
          },
        },
        blog: false,
        theme: {
          customCss: ['./src/css/fonts.css', './src/css/custom.css'],
        },
        // Search engines ignore both.
        sitemap: {changefreq: null, priority: null},
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    llmsPlugin,

    // The Examples page shows the source of the files it previews: importing
    // one of them gives its text.
    function examplesAsText(context: {siteDir: string}) {
      return {
        name: 'minstyle-examples-as-text',
        configureWebpack: () => ({
          module: {
            rules: [
              {
                test: /\.html$/,
                include: join(context.siteDir, 'static', 'examples'),
                type: 'asset/source',
              },
            ],
          },
        }),
      };
    },

    // Docusaurus runs CSS through postcss-preset-env, which "polyfills" modern
    // CSS for old browsers. Four of those transforms are harmful here, and the
    // first two are destructive:
    //
    //   cascade-layers        flattens @layer, the very tool that lets minstyle
    //                         and the theme coexist: once flat, file order
    //                         decides again.
    //   custom-properties     pre-resolves var() at compile time. The tokens
    //                         are defined outside the bundle: they became
    //                         unresolvable, and --ifm-color-primary fell back
    //                         to Docusaurus's default blue.
    //   relative-color-syntax rewrites `oklch(from …)`, which the framework
    //                         uses to derive a label's color from its own
    //                         fill.
    //   oklab-function        replaces oklch() with an sRGB equivalent.
    //
    // This package's browserslist only admits browsers that support all of
    // this. There is nothing to polyfill.
    function preserveModernCss() {
      return {
        name: 'minstyle-preserve-modern-css',
        configurePostCss(postCssOptions: {plugins: unknown[]}) {
          postCssOptions.plugins = postCssOptions.plugins.map((plugin) =>
            Array.isArray(plugin) &&
            String(plugin[0]).includes('postcss-preset-env')
              ? [
                  plugin[0],
                  {
                    features: {
                      'cascade-layers': false,
                      'custom-properties': false,
                      'relative-color-syntax': false,
                      'oklab-function': false,
                    },
                  },
                ]
              : plugin,
          );
          return postCssOptions;
        },
      };
    },
  ],

  themeConfig: {
    // A social card is a PNG: no platform renders an SVG preview.
    image: 'img/og.png',
    metadata: [
      {property: 'og:type', content: 'website'},
      {property: 'og:site_name', content: 'minstyle.io'},
      {property: 'og:image:width', content: '1200'},
      {property: 'og:image:height', content: '630'},
      {
        property: 'og:image:alt',
        content: 'minstyle.io — the minimal CSS framework built for coding agents',
      },
      {name: 'twitter:card', content: 'summary_large_image'},
      {
        name: 'description',
        content:
          'Simple, lightweight and open source CSS framework: 41 components, dark mode and no JavaScript in one 15 kB file, and a CLI that catches invented classes.',
      },
      {
        name: 'keywords',
        content:
          'minimal CSS framework, simple CSS framework, lightweight CSS framework, coding agents, semantic classes, dark mode, zero JavaScript',
      },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      // The framework follows the OS by default, and the site does the same.
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'minstyle.io',
      logo: {
        alt: 'minstyle.io',
        src: 'img/favicon.svg',
      },
      items: [
        {type: 'search', position: 'right'},
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'right',
          label: 'Doc',
        },
        {to: '/docs/examples', label: 'Examples', position: 'right'},
        {
          href: 'https://github.com/Airmime/minstyle.io',
          label: 'GitHub',
          position: 'right',
        },
        {type: 'docsVersionDropdown', position: 'right'},
        {
          type: 'html',
          position: 'right',
          className: 'navbar-cta',
          value: '<a class="pill quiet" href="/docs/install">Get started</a>',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Introduction', to: '/docs/intro'},
            {label: 'Install', to: '/docs/install'},
            {label: 'Grammar', to: '/docs/grammar'},
            {label: 'Axes', to: '/docs/axes'},
          ],
        },
        {
          title: 'Reference',
          items: [
            {label: 'Blocks', to: '/docs/blocks'},
            {label: 'Utilities', to: '/docs/utilities'},
            {label: 'V2 → V3', to: '/docs/migration'},
            {label: 'V2 documentation', to: '/docs/2.0.2/about'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'GitHub', href: 'https://github.com/Airmime/minstyle.io'},
            {label: 'npm', href: 'https://www.npmjs.com/package/minstyle.io'},
            {label: 'Issues', href: 'https://github.com/Airmime/minstyle.io/issues'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} minstyle.io — MIT License`,
    },
    prism: {
      // The replaced colors were under 4.5:1. Same hues, moved until they pass,
      // on a highlighted line too.
      theme: codeTheme(prismThemes.github, '#faf9f8', {
        '#999988': '#6b6b5e',
        '#e3116c': '#c50e5e',
        '#36acaa': '#1b7472',
        '#00a4db': '#00729a',
        '#d73a49': '#c42f3e',
      }),
      darkTheme: codeTheme(prismThemes.dracula, '#08080a', {
        'rgb(98, 114, 164)': '#9aa5cc',
      }),
      additionalLanguages: ['bash', 'json', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
