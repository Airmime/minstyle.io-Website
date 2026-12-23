import type {ReactNode} from 'react';

/**
 * The mark's definitions, to be mounted once per page.
 *
 * One plate, drawn three times 12.5 apart, each of the two lower plates masked
 * by the one above it dilated by the gap — a 14.6 stroke over a shape stroked
 * at 8 leaves exactly 3.3 all around. The gap is constant by construction, not
 * a number that would only hold along the straight edges: translating a rounded
 * shape downwards preserves the distance along the arms but opens it up in the
 * corners, and that is the trap. Every corner has the same radius for the same
 * reason — a single stroke width everywhere, and a round join is an arc of
 * radius stroke/2 around the vertex.
 *
 * The gradient stops read the --mk-* ramp: the whole identity moves from six
 * custom properties.
 */
export function MarkDefs(): ReactNode {
  return (
    <svg
      width="0"
      height="0"
      style={{position: 'absolute'}}
      aria-hidden="true"
      focusable="false">
      <linearGradient id="mkTop" x1="9" y1="8.5" x2="55" y2="30.5" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="var(--mk-1)" />
        <stop offset="1" stopColor="var(--mk-2)" />
      </linearGradient>
      <linearGradient id="mkMid" x1="9" y1="32" x2="55" y2="43" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="var(--mk-3)" />
        <stop offset="1" stopColor="var(--mk-4)" />
      </linearGradient>
      <linearGradient id="mkBot" x1="9" y1="44.5" x2="55" y2="55.5" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="var(--mk-5)" />
        <stop offset="1" stopColor="var(--mk-6)" />
      </linearGradient>
      <mask id="mkM2" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <rect width="64" height="64" fill="#fff" />
        <path d="M32 8.5 55 19.5 32 30.5 9 19.5Z" fill="#000" stroke="#000" strokeWidth="14.6" strokeLinejoin="round" />
      </mask>
      <mask id="mkM3" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <rect width="64" height="64" fill="#fff" />
        <path d="M32 21 55 32 32 43 9 32Z" fill="#000" stroke="#000" strokeWidth="14.6" strokeLinejoin="round" />
      </mask>
      <symbol id="mark" viewBox="0 0 64 64">
        <path d="M32 33.5 55 44.5 32 55.5 9 44.5Z" mask="url(#mkM3)" fill="url(#mkBot)" stroke="url(#mkBot)" strokeWidth="8" strokeLinejoin="round" />
        <path d="M32 21 55 32 32 43 9 32Z" mask="url(#mkM2)" fill="url(#mkMid)" stroke="url(#mkMid)" strokeWidth="8" strokeLinejoin="round" />
        <path d="M32 8.5 55 19.5 32 30.5 9 19.5Z" fill="url(#mkTop)" stroke="url(#mkTop)" strokeWidth="8" strokeLinejoin="round" />
      </symbol>
    </svg>
  );
}

export function Mark({className = 'mark'}: {className?: string}): ReactNode {
  return (
    <svg className={className} aria-hidden="true">
      <use href="#mark" />
    </svg>
  );
}
