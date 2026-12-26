import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

export default function Close(): ReactNode {
  return (
    <section className="pg-close">
      <div className="shell">
        <h2 className="t-sec" style={{maxWidth: '18ch', marginInline: 'auto'}}>
          Nothing left for your agent to invent
        </h2>
        <p className="sub">
          MIT licensed. V2 stays available on the CDN — nothing forces you to move.
        </p>
        <div className="cta-row">
          <Link className="pill" to="/docs/install">
            npm install minstyle.io
          </Link>
          <Link className="pill quiet" to="/docs/migration">
            Migrating from V2
          </Link>
        </div>
      </div>
    </section>
  );
}
