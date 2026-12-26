import {useEffect, useRef, useState, type ReactNode} from 'react';
import CodeBlock from '@theme/CodeBlock';
import {useColorMode} from '@docusaurus/theme-common';

/* The pages switch to their phone layout under 768px. */
const DESKTOP = 769;

/* What the frame shows of the page on a desktop screen, before it is scaled. */
const SCREEN = {width: 1280, height: 800};

/* A preview has no server to answer a form. The dialogs' forms only close. */
const holdForm = (event: SubmitEvent) => {
  if ((event.target as HTMLFormElement).method !== 'dialog') event.preventDefault();
};

/**
 * A complete page: its rendering, then its HTML.
 *
 * The page is a file, `static/examples/<name>.html`. The frame loads it, the
 * code block shows its text, and it opens on its own at the same address: there
 * is one source, and `minstyle check` reads it with the rest of the build.
 *
 * The frame is a document of its own because these pages fill the window:
 * inside this one, their shell, their `<main>` and their `<h1>` would clash with
 * the site's.
 */
export default function PageExample({name}: {name: string}): ReactNode {
  const {colorMode} = useColorMode();
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState<number>();

  const prepare = () => {
    /* Empty while the page loads: the frame's load event calls this again. */
    const root = frame.current?.contentDocument?.documentElement;
    if (!root) return;
    root.dataset.msTheme = document.documentElement.dataset.theme;
    root.addEventListener('submit', holdForm);
  };
  useEffect(prepare, [colorMode]);

  /* On a desktop screen, the page is laid out at its full width and scaled down
     to the column. On a phone, it keeps the phone's width. */
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setScale(window.innerWidth >= DESKTOP ? entry.contentRect.width / SCREEN.width : 1),
    );
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const source: string = require(`@site/static/examples/${name}.html`);
  const scaled = scale !== undefined && scale !== 1;
  return (
    <div className="doc-example">
      <div
        ref={box}
        className="doc-page"
        style={{blockSize: SCREEN.height * (scaled ? scale : 0.75)}}>
        <iframe
          ref={frame}
          title={`Preview of the ${name} page`}
          src={`/examples/${name}.html`}
          loading="lazy"
          onLoad={prepare}
          style={
            scaled
              ? {inlineSize: SCREEN.width, blockSize: SCREEN.height, transform: `scale(${scale})`}
              : {inlineSize: '100%', blockSize: '100%'}
          }
        />
      </div>
      <CodeBlock language="html">{source.trim()}</CodeBlock>
    </div>
  );
}
