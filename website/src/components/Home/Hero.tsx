import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {Mark} from '../Mark';

export default function Hero(): ReactNode {
  return (
    <header className="shell pg-hero center">
      <Mark className="mark rise" />

      <p className="category rise d1" style={{marginBlockStart: '1.75rem'}}>
        336 classes &middot; 10 kB
      </p>

      <h1 className="t-hero rise d2">The CSS framework built for coding agents</h1>

      <p className="sub rise d3">
        One stylesheet, one grammar, one linter. Drop it in and your agent has a
        list it can&rsquo;t stray from. No JavaScript, no build step.
      </p>

      <div className="cta-row rise d4">
        <Link className="pill" to="/docs/install">
          Get started
        </Link>
        <Link className="pill quiet" to="/docs/intro">
          Why coding agents
        </Link>
      </div>

      {/* In place of a wall of customer logos: we have none and will not make
          any up. This is where the framework actually runs. */}
      <div className="stack rise d5">
        <p>Works with the agent you already use</p>
        <ul>
          <li>Claude Code</li>
          <li>Cursor</li>
          <li>Copilot</li>
          <li>Windsurf</li>
          <li>Codex</li>
          <li>Zed</li>
        </ul>
      </div>
    </header>
  );
}
