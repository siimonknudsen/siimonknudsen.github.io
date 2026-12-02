/**
 * SkillArt: thin-line illustrations for the About skill cards (Simon,
 * 2026-12-02). One abstract drawing per skill (circles, rays, nested
 * shapes), each picked from 30 variants on a review page that is now gone.
 * Drawn on a 120px grid in currentColor; strokes stay 1px at any size
 * (`.art * { vector-effect: non-scaling-stroke }` in SkillCard.module.css).
 */

const C = 60 // centre of the 120 grid
const r2 = (n) => Math.round(n * 100) / 100
const UX_TREE = [[60, 18], [32, 54], [88, 54], [16, 92], [48, 92], [72, 92], [104, 92]]

const LINE_ABSTRACT = {

  // A tree of circles: structure and hierarchy (Simon's pick, /skill-art UX 2,
  // 2026-12-02; was 6, a flow with a loop back, and before that 22 and 18).
  'UX Design': (
    <>
      {[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].map(([a, b]) => (
        <line key={`e${a}${b}`} x1={UX_TREE[a][0]} y1={UX_TREE[a][1]} x2={UX_TREE[b][0]} y2={UX_TREE[b][1]} />
      ))}
      {UX_TREE.map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="6" />
      ))}
    </>
  ),
  // Golden rectangles with their arcs: proportion (Simon's pick, /skill-art
  // UI 4, 2026-12-02).
  'UI Design': (
    <>
      <rect x="12" y="30" width="96" height="60" />
      <path d="M72 30 V90 M72 67 H108" />
      <path d="M72 90 A 60 60 0 0 1 12 30 M72 30 A 36 36 0 0 1 108 67" />
    </>
  ),
  // A scale of circles resting on one line (Simon's pick, /skill-art Design
  // Systems 16, 2026-12-02; was 28, the 4x4 tile grid).
  'Design Systems': (
    <>
      {[8, 16, 28, 44].map((r) => (
        <circle key={r} cx="60" cy={104 - r} r={r} />
      ))}
    </>
  ),
  // One idea, three versions: one solid, two dashed (Simon's pick,
  // /skill-art Prototyping 12, 2026-12-02).
  Prototyping: (
    <>
      <path d="M14 60 H46" />
      {[30, 60, 90].map((y) => (
        <path key={y} d={`M46 60 C 70 60, 70 ${y}, 100 ${y}`} strokeDasharray={y === 60 ? undefined : '2 3'} />
      ))}
      <circle cx="14" cy="60" r="4" />
      {[30, 60, 90].map((y) => (
        <circle key={`e${y}`} cx="104" cy={y} r="4" />
      ))}
    </>
  ),
  // Focus brackets round a dot: zooming in on the real need (Simon's pick,
  // /skill-art Research 5, 2026-12-02).
  'User Research & Testing': (
    <>
      <path d="M20 40 V20 H40 M80 20 H100 V40 M100 80 V100 H80 M40 100 H20 V80" />
      <circle cx="60" cy="60" r="10" />
      <circle cx="60" cy="60" r="2" />
    </>
  ),
  // A burst of 48 rays of many lengths (Simon's pick, /skill-art AI 20,
  // 2026-12-02).
  'AI Product Design': (
    <>
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2
        const r1 = 8
        const rr = 16 + ((i * 17) % 32)
        return (
          <line key={i} x1={r2(C + Math.cos(a) * r1)} y1={r2(C + Math.sin(a) * r1)} x2={r2(C + Math.cos(a) * rr)} y2={r2(C + Math.sin(a) * rr)} />
        )
      })}
    </>
  ),
  // A dense histogram of thin lines, a bell curve (Simon's pick, /skill-art
  // Data 9, 2026-12-02).
  'Data-Heavy Interfaces': (
    <>
      {Array.from({ length: 30 }, (_, i) => {
        const x = 16 + i * 3
        const h = 10 + Math.round(60 * Math.exp(-((i - 15) ** 2) / 50))
        return <line key={i} x1={x} y1="100" x2={x} y2={100 - h} />
      })}
    </>
  ),
  // Stacked layers: the layers a front end is built from.
  'Frontend Development': (
    <>
      {[36, 48, 60, 72, 84].map((y) => (
        <polygon key={y} points={`60,${y - 18} 100,${y} 60,${y + 18} 20,${y}`} />
      ))}
    </>
  ),
}

// Optical sizing for the abstract set (Simon, 2026-12-02: "make them fill the
// same in visual balance"). Each drawing's measured bounding box [x, y, w, h]
// in the 120 grid; SkillArt scales it so every drawing covers the same area
// (sqrt(w*h) = FIT_AREA), never wider or taller than FIT_MAX, centred.
// Re-measure (getBBox on the <g>) when a drawing changes.
const FIT_AREA = 92
const FIT_MAX = 112
const ABSTRACT_BOX = {
  'UX Design': [10, 12, 100, 86],
  'UI Design': [12, 30, 96, 60],
  'Design Systems': [16, 16, 88, 88],
  Prototyping: [10, 26, 98, 68],
  'User Research & Testing': [20, 20, 80, 80],
  'AI Product Design': [19, 23, 87, 81],
  'Data-Heavy Interfaces': [16, 30, 87, 70],
  'Frontend Development': [20, 18, 80, 84],
}
const fitTransform = (box) => {
  if (!box) return undefined
  const [x, y, w, h] = box
  const s = Math.min(FIT_AREA / Math.sqrt(w * h), FIT_MAX / Math.max(w, h))
  return `translate(60 60) scale(${r2(s * 1000) / 1000}) translate(${-(x + w / 2)} ${-(y + h / 2)})`
}

function SkillArt({ name, className }) {
  const art = LINE_ABSTRACT[name]
  if (!art) return null
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <g transform={fitTransform(ABSTRACT_BOX[name])}>{art}</g>
    </svg>
  )
}

export default SkillArt
