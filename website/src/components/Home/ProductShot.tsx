import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

/**
 * Six screens assembled from the framework's vocabulary alone. No screenshots:
 * everything here is rendered by minstyle.min.css, and every `ms-*` class
 * passes `npx minstyle.io check`.
 */
export default function ProductShot(): ReactNode {
  return (
    <div className="shell hero-shot rise d6">
      <div className="center" style={{marginBlockEnd: 'clamp(2rem, 4vw, 3rem)'}}>
        <h2 className="t-sec" style={{maxWidth: '24ch', marginInline: 'auto'}}>
          Look what the 350 class names build
        </h2>
        <p className="sub">
          An app, a pricing card, a chart, a form, an article, a testimonial. Six
          screens assembled from the vocabulary alone — no custom CSS, no
          component library, nothing an agent would have to invent.
        </p>
        <svg
          className="cue"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <path d="M12 4v15M6 13.5l6 6 6-6" />
        </svg>
      </div>

      <div className="bento">
        {/* A dashboard, inside the framework's browser block */}
        <div className="surface">
          <div className="ms-browser">
            <div className="ms-browser-bar">
              <span className="ms-browser-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="ms-browser-url">app.northwind.co/billing</span>
            </div>
            <div className="ms-browser-content">
              <nav className="ms-menu ms-ghost ms-sm ms-mb-4">
                <a className="ms-menu-brand" href="#billing">
                  Northwind
                </a>
                <ul className="ms-menu-list">
                  <li>
                    <a className="ms-menu-link ms-active" href="#billing">
                      Billing
                    </a>
                  </li>
                  <li>
                    <a className="ms-menu-link" href="#usage">
                      Usage
                    </a>
                  </li>
                  <li>
                    <a className="ms-menu-link" href="#team">
                      Team
                    </a>
                  </li>
                </ul>
              </nav>

              <div className="ms-d-flex ms-gap-3 ms-flex-wrap ms-mb-4">
                <div className="ms-stat ms-soft ms-sm ms-flex-grow-1">
                  <p className="ms-stat-value">$12,480</p>
                  <p className="ms-stat-label">Billed this month</p>
                </div>
                <div className="ms-stat ms-soft ms-sm ms-flex-grow-1">
                  <p className="ms-stat-value">318</p>
                  <p className="ms-stat-label">Active seats</p>
                </div>
                <div className="ms-stat ms-soft ms-sm ms-flex-grow-1">
                  <p className="ms-stat-value">2.1%</p>
                  <p className="ms-stat-label">Churn</p>
                </div>
              </div>

              <table className="ms-table ms-sm">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Plan</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#4021</td>
                    <td>Team</td>
                    <td>$1,160</td>
                    <td>
                      <span className="ms-badge ms-success ms-soft ms-sm">Paid</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#4020</td>
                    <td>Team</td>
                    <td>$1,160</td>
                    <td>
                      <span className="ms-badge ms-warning ms-soft ms-sm">Pending</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#4019</td>
                    <td>Starter</td>
                    <td>$240</td>
                    <td>
                      <span className="ms-badge ms-danger ms-soft ms-sm">Failed</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#4018</td>
                    <td>Team</td>
                    <td>$1,040</td>
                    <td>
                      <span className="ms-badge ms-success ms-soft ms-sm">Paid</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#4017</td>
                    <td>Team</td>
                    <td>$1,040</td>
                    <td>
                      <span className="ms-badge ms-success ms-soft ms-sm">Paid</span>
                    </td>
                  </tr>
                  <tr>
                    <td>#4016</td>
                    <td>Starter</td>
                    <td>$240</td>
                    <td>
                      <span className="ms-badge ms-success ms-soft ms-sm">Paid</span>
                    </td>
                  </tr>
                </tbody>
              </table>

              <nav className="ms-pagination ms-sm ms-mt-4" aria-label="Invoices">
                <ul>
                  <li>
                    <a className="ms-pagination-link ms-active" href="#page-1" aria-current="page">
                      1
                    </a>
                  </li>
                  <li>
                    <a className="ms-pagination-link" href="#page-2">
                      2
                    </a>
                  </li>
                  <li>
                    <a className="ms-pagination-link" href="#page-3">
                      3
                    </a>
                  </li>
                  <li>
                    <a className="ms-pagination-link" href="#page-2">
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="bento-side">
          {/* A pricing card */}
          <div className="surface surface-pad">
            <span className="ms-badge ms-primary ms-soft ms-sm">Team</span>
            <p className="ms-price">
              $29<small>/seat/month</small>
            </p>
            <ul className="ms-list ms-sm ms-mt-3">
              <li>Unlimited projects</li>
              <li>SSO and audit log</li>
              <li>Priority support</li>
            </ul>
            <button className="ms-btn ms-primary ms-w-full ms-mt-4" type="button">
              Start free trial
            </button>
          </div>

          {/* A chart, drawn from a table, without canvas */}
          <div className="surface surface-pad">
            <table className="ms-line">
              <caption>Requests &middot; last 7 days</caption>
              <tbody>
                <tr style={{'--ms-from': '.28', '--ms-to': '.28'} as React.CSSProperties}>
                  <th>Mon</th>
                  <td>28</td>
                </tr>
                <tr style={{'--ms-from': '.28', '--ms-to': '.35'} as React.CSSProperties}>
                  <th>Tue</th>
                  <td>35</td>
                </tr>
                <tr style={{'--ms-from': '.35', '--ms-to': '.30'} as React.CSSProperties}>
                  <th>Wed</th>
                  <td>30</td>
                </tr>
                <tr style={{'--ms-from': '.30', '--ms-to': '.52'} as React.CSSProperties}>
                  <th>Thu</th>
                  <td>52</td>
                </tr>
                <tr style={{'--ms-from': '.52', '--ms-to': '.48'} as React.CSSProperties}>
                  <th>Fri</th>
                  <td>48</td>
                </tr>
                <tr style={{'--ms-from': '.48', '--ms-to': '.66'} as React.CSSProperties}>
                  <th>Sat</th>
                  <td>66</td>
                </tr>
                <tr style={{'--ms-from': '.66', '--ms-to': '.80'} as React.CSSProperties}>
                  <th>Sun</th>
                  <td>80</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bento bento-3">
        {/* A settings form, error state included */}
        <div className="surface surface-pad">
          <div className="ms-field ms-mb-3">
            <label htmlFor="bento-name">Workspace name</label>
            <input id="bento-name" type="text" defaultValue="Northwind" readOnly />
          </div>
          <div className="ms-field ms-danger">
            <label htmlFor="bento-slug">URL slug</label>
            <input id="bento-slug" type="text" defaultValue="north wind" readOnly />
            <p className="ms-field-hint">Spaces are not allowed.</p>
          </div>
          <div className="ms-d-flex ms-gap-2 ms-mt-4">
            <button className="ms-btn ms-primary ms-sm" type="button">
              Save
            </button>
            <button className="ms-btn ms-ghost ms-sm" type="button">
              Cancel
            </button>
          </div>
        </div>

        {/* An editorial card */}
        <div className="surface surface-pad">
          <article className="ms-article">
            <p className="ms-article-meta">Engineering &middot; 6 min read</p>
            <h3 className="ms-article-title">Why we stopped writing utility classes</h3>
            <p className="ms-article-text">
              A closed vocabulary turned code review into a lint step. Here is
              what the first quarter looked like.
            </p>
            <p className="ms-article-tags">
              <span className="ms-badge ms-sm ms-soft">CSS</span>
              <span className="ms-badge ms-sm ms-soft">Tooling</span>
              <span className="ms-badge ms-sm ms-soft">Agents</span>
            </p>
          </article>
        </div>

        {/* A testimonial */}
        <div className="surface surface-pad">
          <span
            className="ms-rating"
            style={{'--ms-value': 1} as React.CSSProperties}
            role="img"
            aria-label="Rated 5 out of 5"
          />
          <blockquote className="ms-quote ms-mt-3">
            <p>
              We moved the whole team over in an afternoon. The new billing page
              answers in one screen what used to take three.
            </p>
          </blockquote>
          <div className="ms-user ms-inline ms-mt-4">
            <span className="ms-avatar ms-sm">IL</span>
            <div>
              <p className="ms-user-title">Ines Lambert</p>
              <p className="ms-user-meta">Staff engineer, Northwind</p>
            </div>
          </div>
        </div>
      </div>

      <p
        className="center"
        style={{
          color: 'var(--ms-text-muted)',
          fontSize: '.875rem',
          marginBlockStart: '1.25rem',
        }}>
        The chart is a <code>&lt;table&gt;</code>, the browser frame is a block,
        the error state is one modifier. Switch the theme of this page and every
        one of them follows.
      </p>
      <p className="center" style={{fontSize: '.875rem', marginBlockStart: '.5rem'}}>
        <Link to="/docs/blocks">Browse the 41 CSS components</Link> or{' '}
        <Link to="/docs/examples">copy a complete page</Link>.
      </p>
    </div>
  );
}
