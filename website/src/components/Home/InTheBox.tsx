import type {ReactNode} from 'react';

export default function InTheBox(): ReactNode {
  return (
    <section className="sec shell">
      <div className="center" style={{marginBlockEnd: '3rem'}}>
        <h2 className="t-sec">What you get without writing anything</h2>
      </div>

      <div className="grid6">
        <div>
          <h3>Dark mode</h3>
          <p>
            Follows the OS, overridable with <code>data-ms-theme</code>. No class
            to add, no toggle to build — the one in this navigation bar is eight
            lines.
          </p>
        </div>
        <div>
          <h3>Cascade layers</h3>
          <p>
            Your own CSS overrides the framework without a single{' '}
            <code>!important</code>.
          </p>
        </div>
        <div>
          <h3>Logical properties</h3>
          <p>Used throughout, so right-to-left works without a second stylesheet.</p>
        </div>
        <div>
          <h3>Platform behaviour</h3>
          <p>
            The dropdown is a <code>popover</code>, the accordion a group of{' '}
            <code>&lt;details&gt;</code>, the modal a <code>&lt;dialog&gt;</code>, the
            switch a checkbox. Keyboard and
            Escape come from the browser.
          </p>
        </div>
        <div>
          <h3>Charts without canvas</h3>
          <p>
            Line and bar data lives in a <code>&lt;table&gt;</code>: readable
            numbers with CSS off, a plot with CSS on.
          </p>
        </div>
        <div>
          <h3>Motion and forced colors</h3>
          <p>
            <code>prefers-reduced-motion</code> and <code>forced-colors</code>{' '}
            respected out of the box.
          </p>
        </div>
      </div>
    </section>
  );
}
