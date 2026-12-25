import type {ReactNode} from 'react';

export default function Figures(): ReactNode {
  return (
    <section className="sec shell">
      <div className="figures">
        <div>
          <b>12 kB</b>
          <span>Gzipped. 66 kB minified.</span>
        </div>
        <div>
          <b>39</b>
          <span>Semantic blocks.</span>
        </div>
        <div>
          <b>0</b>
          <span>Lines of runtime JavaScript.</span>
        </div>
        <div>
          <b>0</b>
          <span>
            <code>!important</code> in the build. 1227 in V2.
          </span>
        </div>
      </div>
    </section>
  );
}
