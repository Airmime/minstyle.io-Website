import {useEffect, useRef, useState, type ReactNode} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import {useDoc, useDocsVersion} from '@docusaurus/plugin-content-docs/client';

/* V1 and V2 switch their layout at 768px: up to that width the menu collapses. */
const DESKTOP = 769;

/* The stylesheet of V1's Font Awesome kit. It is linked directly rather than
   through the kit's script, which would run with access to the whole page. The
   kit V2 used is closed: its examples render without their icons. */
const ICONS: Record<string, string> = {
  '1.1.0':
    '<link rel="stylesheet" href="https://ka-f.fontawesome.com/releases/v5.15.4/css/free.min.css?token=d35975edad">',
};

const siteTheme = () => document.documentElement.dataset.theme ?? 'light';

/* `<base target>`: a link in an example opens in the page, not in the frame. */
const pageOf = (html: string, version: string) => `<!doctype html>
<html lang="en" data-version="${version}" data-theme="${siteTheme()}" style="--screen-height:${window.innerHeight}px">
<head>
<meta charset="utf-8">
<base target="_parent">
<link rel="stylesheet" href="/examples/${version}/minstyle.css">
${(html.includes('class="fa') && ICONS[version]) || ''}
<link rel="stylesheet" href="/examples/frame.css">
</head>
<body><div class="frame-content">${html}</div></body>
</html>`;

/**
 * An example from an archived version, rendered with that version's stylesheet.
 *
 * The versions share the `ms-` prefix but not the CSS, so the example gets a
 * document of its own: neither stylesheet can reach the other. The stylesheet
 * is `static/examples/<version>/minstyle.css`.
 *
 * The frame is written in the browser, not at build time: its height, its theme
 * and its width all depend on the page around it. A consequence worth keeping:
 * no archived markup lands in the built HTML, so `minstyle check` covers every
 * page of the build, archived ones included, without an exception.
 */
export default function ArchivedExample({html}: {html: string}): ReactNode {
  const {version} = useDocsVersion();
  const {metadata} = useDoc();
  const {colorMode} = useColorMode();
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [srcDoc, setSrcDoc] = useState<string>();
  const [size, setSize] = useState({width: 0, height: 0, scale: 1});

  useEffect(() => setSrcDoc(pageOf(html, version)), [html, version]);

  const applyTheme = () => {
    const root = frame.current?.contentDocument?.documentElement;
    if (root) root.dataset.theme = siteTheme();
  };
  useEffect(applyTheme, [colorMode]);

  /* On a desktop screen the text column is narrower than that breakpoint, and
     every example would show its mobile layout. The frame is then laid out at
     the desktop width and scaled down to fit. */
  const fit = () => {
    const body = frame.current?.contentDocument?.body;
    if (!box.current || !body) return;
    const available = box.current.clientWidth;
    const width =
      window.innerWidth >= DESKTOP ? Math.max(available, DESKTOP) : available;
    setSize({width, height: body.scrollHeight, scale: available / width});
  };

  useEffect(() => {
    const observer = new ResizeObserver(fit);
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const onLoad = () => {
    const view = frame.current?.contentWindow as (Window & typeof globalThis) | null;
    if (!view) return;
    applyTheme();
    fit();
    new view.ResizeObserver(fit).observe(view.document.body);
    /* A dropdown or a menu that opens overflows the body without resizing it. */
    for (const event of ['change', 'mouseover', 'mouseout', 'transitionend']) {
      view.document.addEventListener(event, fit);
    }
  };

  return (
    <div
      ref={box}
      className="doc-archived"
      style={{blockSize: size.height ? size.height * size.scale : '4rem'}}>
      {srcDoc && (
        <iframe
          ref={frame}
          title={`${metadata.title}: example rendered with minstyle.io ${version}`}
          loading="lazy"
          srcDoc={srcDoc}
          onLoad={onLoad}
          style={{
            inlineSize: size.width || '100%',
            blockSize: size.height || undefined,
            transform: size.scale < 1 ? `scale(${size.scale})` : undefined,
          }}
        />
      )}
    </div>
  );
}
