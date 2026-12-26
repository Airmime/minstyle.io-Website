import type {ReactNode} from 'react';

export default function InstallPaths(): ReactNode {
  return (
    <section className="sec shell">
      <div className="center" style={{marginBlockEnd: '3rem'}}>
        <h2 className="t-sec">The same vocabulary, however you install it</h2>
        <p className="sub">No build step on your side in any of the three.</p>
      </div>

      <div className="three">
        <div className="panel">
          <h3>npm</h3>
          <p>One dependency, one stylesheet, no peer requirements.</p>
          <pre>npm install minstyle.io</pre>
        </div>
        <div className="panel">
          <h3>CDN</h3>
          <p>No install at all. Nothing in the package makes a network call at runtime.</p>
          <pre>&lt;link rel=&quot;stylesheet&quot; href=&quot;…/minstyle.min.css&quot;&gt;</pre>
        </div>
        <div className="panel">
          <h3>CLI</h3>
          <p>The validator and the agent files, installed with the package.</p>
          <pre>{'npx minstyle.io init\nnpx minstyle.io check'}</pre>
        </div>
      </div>
    </section>
  );
}
