import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {Mark} from '../Mark';

export default function Hero(): ReactNode {
  return (
    <header className="shell pg-hero center">
      <Mark className="mark rise" />

      <p className="category rise d1" style={{marginBlockStart: '1.75rem'}}>
        350 classes &middot; 15 kB
      </p>

      <h1 className="t-hero rise d2">The minimal CSS framework built for coding agents</h1>

      <p className="sub rise d3">
        Simple, lightweight and open source: 41 components and dark mode in one
        stylesheet, and a linter that catches the classes your agent invents. No
        JavaScript, no build step.
      </p>

      <div className="cta-row rise d4">
        <Link className="pill" to="/docs/install">
          Get started
        </Link>
        <Link className="pill quiet" to="/docs/intro">
          Why coding agents
        </Link>
      </div>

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
