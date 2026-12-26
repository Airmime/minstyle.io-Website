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
            <li>Fourteen blocks were added in 3.0 without a single new modifier.</li>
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
            <code>npx minstyle check</code> exits non-zero on any class that does
            not exist. Utility-first frameworks cannot ship this:{' '}
            <code>p-[13px]</code> makes their space infinite.
          </p>
          <ul className="ticks">
            <li>
              Reads HTML plus <code>erb</code>, <code>twig</code>, <code>php</code>,{' '}
              <code>jsx</code>, <code>vue</code> and <code>astro</code>.
            </li>
            <li>Classes assembled at runtime are skipped, not wrongly flagged.</li>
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
            <span className="win-title">.github/workflows/ci.yml</span>
          </div>
          <pre className="term-out">
            <span className="d">$</span>{' '}
            <span className="w">npx minstyle check &quot;app/views/**/*.erb&quot;</span>
            {'\n\n'}
            <span className="ok">✓</span>{' '}
            <span className="w">218 files, 1,904 classes, 0 errors</span>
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
            One command, and the whole vocabulary is in your agent&rsquo;s context
          </h3>
          <p style={{color: 'var(--ms-text-muted)'}}>
            <code>npx minstyle init</code> writes <code>AGENTS.md</code>,{' '}
            <code>CLAUDE.md</code> and <code>.cursor/rules</code> in <em>your</em>{' '}
            project, each carrying the full class list with its axes, its
            conflicts and a canonical example per entry.
          </p>
          <ul className="ticks">
            <li>
              Generated from the compiled CSS, never hand-maintained — the docs,
              the rules and the validator cannot drift from what ships.
            </li>
            <li>The docs ship as Markdown inside the package, so they work offline.</li>
          </ul>
        </div>

        <div className="surface surface-pad">
          <div className="ms-code ms-sm">
            <p className="ms-code-bar">minstyle.io/classes.json — 344 entries</p>
            <pre className="ms-code-content">
              <code>
                {'{\n' +
                  '  "name": "ms-primary",\n' +
                  '  "kind": "modifier",\n' +
                  '  "axis": "Intent",\n' +
                  '  "conflicts": ["ms-success", "ms-warning",\n' +
                  '                "ms-danger", "ms-info"],\n' +
                  '  "docUrl": "https://minstyle.io/docs/axes#intent"\n' +
                  '}'}
              </code>
            </pre>
          </div>
          <div className="ms-d-flex ms-gap-3 ms-mt-4 ms-flex-wrap">
            <span className="ms-badge ms-sm ms-soft">39 blocks</span>
            <span className="ms-badge ms-sm ms-soft">65 parts</span>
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
            Colours are computed in OKLCH from a lightness range clamped per
            mode, so a retheme cannot produce unreadable text. 168 ratios are
            measured on real rendering in CI, and the build fails if one drops
            below AA.
          </p>
          <ul className="ticks">
            <li>
              Retheming is one custom property: <code>--ms-primary</code>.
            </li>
            <li>
              The label on a filled control is computed from the fill. Switch
              this page to light and watch the five labels below flip on their
              own.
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
