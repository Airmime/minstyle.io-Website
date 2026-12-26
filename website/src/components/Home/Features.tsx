import Link from '@docusaurus/Link';
import type {ReactNode} from 'react';

export default function Features(): ReactNode {
  return (
    <div className="shell">
      {/* ── 01 — Composition ── */}
      <div className="feat">
        <div className="copy">
          <p className="eyebrow">Composition</p>
          <h3 className="t-feat">
            One block class, plus modifiers drawn from orthogonal axes
          </h3>
          <p style={{color: 'var(--ms-text-muted)'}}>
            The same twenty-six words apply to every block that accepts their
            axis. Know <code>ms-btn ms-primary ms-lg</code> and you already know{' '}
            <code>ms-badge ms-primary ms-lg</code> — the API is derivable rather
            than memorised.
          </p>
          <ul className="ticks">
            <li>
              No compound names. <code>ms-btn-primary</code> does not exist, and
              never will.
            </li>
            <li>Sixteen blocks were added in 3.0 without a single new modifier.</li>
          </ul>
        </div>

        <div className="surface surface-pad">
          <div className="ms-code ms-sm">
            <pre className="ms-code-content">
              <code>
                {'<button class="ms-btn   ms-primary ms-lg ms-pill">Send</button>\n' +
                  '<span   class="ms-badge ms-danger  ms-sm">Failed</span>\n' +
                  '<div    class="ms-alert ms-success ms-soft">Saved.</div>'}
              </code>
            </pre>
          </div>

          <div className="ms-d-flex ms-gap-2 ms-items-center ms-flex-wrap ms-mt-4">
            <button className="ms-btn ms-primary ms-lg ms-pill" type="button">
              Send
            </button>
            <span className="ms-badge ms-danger ms-sm">Failed</span>
            <span className="ms-badge ms-success ms-sm ms-soft">Passed</span>
          </div>
          <div className="ms-alert ms-success ms-soft ms-mt-3">
            <p>Saved.</p>
          </div>
        </div>
      </div>

      {/* ── 02 — Verification ── */}
      <div className="feat flip">
        <div className="copy">
          <p className="eyebrow">Verification</p>
          <h3 className="t-feat">
            A class space small enough to enumerate — so small enough to check
          </h3>
          <p style={{color: 'var(--ms-text-muted)'}}>
            <code>npx minstyle.io check</code> exits non-zero on any class that does
            not exist. Utility-first frameworks cannot ship this:{' '}
            <code>p-[13px]</code> makes their space infinite.
          </p>
          <ul className="ticks">
            <li>
              Reads HTML plus <code>erb</code>, <code>twig</code>, <code>php</code>,{' '}
              <code>jsx</code>, <code>vue</code>, <code>astro</code> and more.
            </li>
            <li>Counts the classes built at run time, which it can only read in part.</li>
            <li>Recognises V2 names and points at the replacement.</li>
          </ul>
        </div>

        <div className="surface term">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="win-title">The eight pages of our Examples</span>
          </div>
          <pre className="term-out">
            <span className="d">$</span>{' '}
            <span className="w">npx minstyle.io check examples</span>
            {'\n\n'}
            <span className="ok">No errors.</span>
            {'\n'}
            <span className="w">8 files, 763 classes checked</span>
            {'\n\n'}
            <span className="d">$</span> <span className="w">echo $?</span>
            {'\n'}
            <span className="ok">0</span>
          </pre>
        </div>
      </div>

      {/* ── 03 — Agent setup ── */}
      <div className="feat">
        <div className="copy">
          <p className="eyebrow">Agent setup</p>
          <h3 className="t-feat">
            One command, and the vocabulary is in your agent&rsquo;s context
          </h3>
          <p style={{color: 'var(--ms-text-muted)'}}>
            <code>npx minstyle.io init</code> sets up Claude Code, Codex, GitHub
            Copilot and Cursor in <em>your</em> project: the rules, the 26 modifiers, the 41 blocks with the axes
            each accepts, and where to read the rest.
          </p>
          <ul className="ticks">
            <li>
              Generated from the compiled CSS, never hand-maintained — the docs,
              the rules and the validator cannot drift from what ships.
            </li>
            <li>
              The docs ship as Markdown inside the package, so they work
              offline.
            </li>
            <li>
              <Link to="/docs/agent-context">Which file for which agent</Link>
            </li>
          </ul>
        </div>

        <div className="surface surface-pad">
          <div className="ms-code ms-sm">
            <p className="ms-code-bar">minstyle.io/classes.json — 350 entries</p>
            <pre className="ms-code-content">
              <code>
                {'{\n' +
                  '  "name": "ms-primary",\n' +
                  '  "kind": "modifier",\n' +
                  '  "axis": "Intent",\n' +
                  '  "conflicts": ["ms-success", "ms-warning",\n' +
                  '                "ms-danger", "ms-info", "ms-gradient"],\n' +
                  '  "docUrl": "https://minstyle.io/docs/axes#intent"\n' +
                  '}'}
              </code>
            </pre>
          </div>
          <div className="ms-d-flex ms-gap-3 ms-mt-4 ms-flex-wrap">
            <span className="ms-badge ms-sm ms-soft">41 blocks</span>
            <span className="ms-badge ms-sm ms-soft">69 parts</span>
            <span className="ms-badge ms-sm ms-soft">26 modifiers</span>
            <span className="ms-badge ms-sm ms-soft">214 utilities</span>
          </div>
        </div>
      </div>

      {/* ── 04 — Accessibility ── */}
      <div className="feat flip">
        <div className="copy">
          <p className="eyebrow">Accessibility</p>
          <h3 className="t-feat">Contrast is derived, not chosen</h3>
          <p style={{color: 'var(--ms-text-muted)'}}>
            Text on a fill is black or white, whichever its luminance calls
            for. 5,832 brand colours spread over sRGB are measured on real
            rendering in CI, in both modes, and the build fails if one drops
            below AA.
          </p>
          <ul className="ticks">
            <li>
              Retheming is one custom property: <code>--ms-primary</code>.
            </li>
            <li>
              The label on a filled control is computed from the fill. Switch
              this page between light and dark, and watch the labels below flip on
              their own.
            </li>
          </ul>
        </div>

        <div className="surface surface-pad">
          <div className="ramp">
            <div style={{'--fill': 'var(--ms-primary)'} as React.CSSProperties}>Primary</div>
            <div style={{'--fill': 'var(--ms-success)'} as React.CSSProperties}>Success</div>
            <div style={{'--fill': 'var(--ms-warning)'} as React.CSSProperties}>Warning</div>
            <div style={{'--fill': 'var(--ms-danger)'} as React.CSSProperties}>Danger</div>
            <div style={{'--fill': 'var(--ms-info)'} as React.CSSProperties}>Info</div>
          </div>
          <p
            style={{
              color: 'var(--ms-text-muted)',
              fontSize: '.875rem',
              marginBlock: '1rem 0',
            }}>
            Primary is neutral until you set it. Give it the coral of our logo
            and its label turns black, at 6.30:1. White would be 3.33:1 —
            nobody had to notice that.
          </p>
          <div className="ms-code ms-sm ms-mt-4">
            <pre className="ms-code-content">
              <code>:root &#123; --ms-primary: oklch(0.55 0.19 265); &#125;</code>
            </pre>
          </div>
          <div className="ms-d-flex ms-gap-3 ms-items-center ms-mt-4 ms-flex-wrap">
            <span className="ms-avatar ms-sm">RM</span>
            <progress className="ms-progress" value="72" max="100" aria-label="Quota">
              72%
            </progress>
            <input className="ms-switch" type="checkbox" aria-label="Notifications" defaultChecked />
          </div>
        </div>
      </div>
    </div>
  );
}
