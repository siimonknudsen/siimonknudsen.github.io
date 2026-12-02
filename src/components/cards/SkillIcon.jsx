/**
 * SkillIcon — one simple line icon per skill (Simon, 2026-12-02), drawn on a
 * 24px grid with a 1.5px round stroke in currentColor, so it takes the card's
 * on-media ink and scales cleanly. Keyed by the skill title; an unknown title
 * renders nothing.
 */
const PATHS = {
  // A flow: two steps joined by a path to a third.
  'UX Design': (
    <>
      <circle cx="5" cy="6" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <rect x="15.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M7.5 6h3a2 2 0 0 1 2 2v2.5a1.5 1.5 0 0 0 1.5 1.5h1.5M7.5 18h3a2 2 0 0 0 2-2v-2.5" />
    </>
  ),
  // A screen with a header and two blocks.
  'UI Design': (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <rect x="6" y="12" width="5" height="5" rx="1" />
      <path d="M14 13h4M14 16h3" />
    </>
  ),
  // Building blocks: three squares and a circle.
  'Design Systems': (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <circle cx="17" cy="17" r="3.5" />
    </>
  ),
  // A pointer clicking.
  Prototyping: (
    <>
      <path d="M9 9l10 3.5-4.2 1.3-1.3 4.2z" />
      <path d="M5 3.5v2.5M3.5 5H6M2.8 9.5l1.8-.7M9.5 2.8l-.7 1.8" />
    </>
  ),
  // A magnifier.
  'User Research & Testing': (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5" />
      <path d="M8 10.5a2.5 2.5 0 0 1 2.5-2.5" />
    </>
  ),
  // A four-point sparkle and a small one.
  'AI Product Design': (
    <>
      <path d="M10 3c.6 4 2 5.4 6 6-4 .6-5.4 2-6 6-.6-4-2-5.4-6-6 4-.6 5.4-2 6-6z" />
      <path d="M18 14.5c.3 1.8.9 2.4 2.5 2.7-1.6.3-2.2.9-2.5 2.7-.3-1.8-.9-2.4-2.5-2.7 1.6-.3 2.2-.9 2.5-2.7z" />
    </>
  ),
  // A bar chart on a baseline.
  'Data-Heavy Interfaces': (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M6.5 17v-5M11 17V6M15.5 17v-8M20 17v-3" />
    </>
  ),
  // Code brackets.
  'Frontend Development': (
    <>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />
    </>
  ),
}

function SkillIcon({ name, className }) {
  const paths = PATHS[name]
  if (!paths) return null
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  )
}

export default SkillIcon
