import { useId, useLayoutEffect, useRef } from 'react'

/**
 * SkillArt: thin-line illustrations for the About skill cards (Simon,
 * 2026-12-02). One abstract drawing per skill (circles, rays, nested
 * shapes), each picked from 30 variants on a review page that is now gone.
 * Drawn on a 120px grid in currentColor; strokes stay 1px at any size
 * (`.art * { vector-effect: non-scaling-stroke }` in SkillCard.module.css).
 * Each drawing has its own small hover motion (see `m` below).
 */

const C = 60 // centre of the 120 grid
const r2 = (n) => Math.round(n * 100) / 100
const UX_TREE = [[60, 18], [32, 54], [88, 54], [16, 92], [48, 92], [72, 92], [104, 92]]

// Hover motion (Simon, 2026-12-02: "animate each illustration when the card
// is hovered"). A moving part carries data-part plus CSS variables; the
// transition itself lives in SkillCard.module.css, so it only runs on a
// hovering pointer, reverses smoothly mid-way and is off under reduced
// motion. Bolder and longer since (Simon, 2026-12-02: "more Apple"): about
// double the first moves, on a soft spring. --tx/--ty move (px in the drawing's units), --r turns, --s and --sy
// scale, --o is the origin inside the part's own box, --d delays the entry.
const m = ({ tx, ty, r, s, s0, sx, sx0, sy, o, d, dur, op, op0, vb } = {}) => ({
  'data-part': '',
  style: {
    ...(tx != null && { '--tx': `${tx}px` }),
    ...(ty != null && { '--ty': `${ty}px` }),
    ...(r != null && { '--r': `${r}deg` }),
    ...(s != null && { '--s': s }),
    ...(sx != null && { '--sx': sx }),
    ...(sy != null && { '--sy': sy }),
    ...(op != null && { '--op': op }),
    ...(op0 != null && { '--op0': op0 }),
    ...(s0 != null && { '--s0': s0 }),
    ...(sx0 != null && { '--sx0': sx0 }),
    ...(o != null && { '--o': o }),
    ...(d != null && { '--d': `${d}ms` }),
    // dur: this part's own length (default --art-in, 1400ms).
    ...(dur != null && { '--dur': `${dur}ms` }),
    // vb: --o is a point in the 120 grid (e.g. '60px 60px'), not a % of the
    // part's own box, so the pivot never shifts while children move.
    ...(vb && { transformBox: 'view-box' }),
  },
})

// Pause motions (Simon, 2026-12-03: "a constant movement: one larger
// disruptive movement and one more subtle and soothing in between, for all").
// A wrapper around a drawing (or each of its parts) gets data-idle; the loop
// marks the hold and rest pauses on the card and SkillCard.module.css runs
// that type's slow motion once over the pause. Options: i + st stagger parts
// (each part starts st later and ends with the pause), o is the pivot (vb:
// in the 120 grid), amp the size, fx / fy a direction.
// off: keeps the wrapper and its settings but runs nothing (Simon,
// 2026-12-03: only AI Product Design and Frontend Development for now).
const idle = (type, { i, st, o, vb, amp, fx, fy, off } = {}) => ({
  ...(!off && { 'data-idle': type }),
  style: {
    ...(i != null && { '--i': i }),
    ...(st != null && { '--st': st }),
    ...(amp != null && { '--amp': amp }),
    ...(fx != null && { '--fx': fx }),
    ...(fy != null && { '--fy': fy }),
    transformBox: vb ? 'view-box' : 'fill-box',
    transformOrigin: o || '50% 50%',
  },
})

const UX_EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]
const UX_R = 6
// The chosen route (Simon, 2026-12-02: "circles getting filled by choosing a
// specific direction"): top, right branch, one leaf. Hover fills only, the
// circles keep their size (Simon, 2026-12-02: "dont have the ux animation
// grow in size, just the fill out"). Each fill grows from its circle's centre.
const UX_PATH = [0, 2, 5]
const UX_FILL_STEP = 260

// Prototyping (Simon's pick, /skill-art Prototyping 12, 2026-12-02): one idea,
// three versions, one solid and two dashed. In motion: the start pulses, the
// dashed branches fan out and their dashes flow, a solid line fills in over
// the top branch left to right and then over the bottom one (Simon,
// 2026-12-03: the dotted lines always stay, the fill draws on top), and the
// three ends grow. Each solid fill is revealed by a clip rect that grows from
// its left edge. The ends move with their lines
// (same start, same curve) and shift right 4 as they double, so each line
// still stops on the circle's left edge (x 100) and never shows inside it.
// In three beats (Simon, 2026-12-03: "grow first, then draw the lines, then
// fill the circles"): everything grows and fans out (0ms), the solid lines
// draw over the dotted ones (top 700ms, bottom 1100ms), and each circle fills
// as its line reaches it (start 400ms, middle 900ms, top 1500ms, bottom
// 1900ms). Each fill is a solid copy growing from 0 to the circle's size.
const PROTO_BRANCHES = [[30, 700], [90, 1100]] // [end y, draw delay ms]
const PROTO_FILL = { 30: 1500, 60: 900, 90: 1900 } // end y → fill delay ms
const PROTO_DOT = { fill: 'currentColor', stroke: 'none' }
function ProtoArt() {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, '')
  return (
    <>
      {/* Starts on the first circle's edge (x 18) and shortens from that end
          as the circle pulses 1.6x (edge to x 20.4), so it never shows inside
          it (Simon, 2026-12-02). 25.6 / 28 = 0.914. */}
      <path d="M18 60 H46" {...m({ sx: 0.914, o: '46px 60px', vb: true })} />
      <path d="M46 60 C 70 60, 70 60, 100 60" />
      {/* The two dashed branches fan out from the split point while their
          dashes flow (one group, so the scale and the dash flow never fight
          over one element's transition). */}
      <g {...m({ sy: 1.35, o: '46px 60px', vb: true })}>
        {PROTO_BRANCHES.map(([y, d]) => (
          <g key={y}>
            <clipPath id={`${uid}p${y}`}>
              <rect x="44" y="0" width="62" height="120" {...m({ sx0: 0, sx: 1, o: '0% 50%', d })} />
            </clipPath>
            {/* The dotted branch always shows; a solid copy on top fills it
                in from the left as its clip grows (Simon, 2026-12-03). */}
            <path d={`M46 60 C 70 60, 70 ${y}, 100 ${y}`} strokeDasharray="2 3" data-flow="" />
            <path d={`M46 60 C 70 60, 70 ${y}, 100 ${y}`} clipPath={`url(#${uid}p${y})`} />
          </g>
        ))}
      </g>
      <circle cx="14" cy="60" r="4" {...m({ s: 1.6 })} />
      <circle cx="14" cy="60" r="4" {...PROTO_DOT} {...m({ s0: 0, s: 1.6, d: 400 })} />
      {/* Pause motion (off for now): the three versions pulse softly, top to bottom. */}
      {[30, 60, 90].map((y, i) => (
        <g key={`e${y}`} {...idle('beat', { i, st: '260ms', off: true })}>
          <circle cx="104" cy={y} r="4" {...m({ tx: 4, ty: r2((y - 60) * 0.35), s: 2 })} />
          <circle cx="104" cy={y} r="4" {...PROTO_DOT} {...m({ tx: 4, ty: r2((y - 60) * 0.35), s0: 0, s: 2, d: PROTO_FILL[y] })} />
        </g>
      ))}
    </>
  )
}

const LINE_ABSTRACT = {

  // A tree of circles: structure and hierarchy (Simon's pick, /skill-art UX 2,
  // 2026-12-02; was 6, a flow with a loop back, and before that 22 and 18).
  // Lines run circle edge to circle edge, so none shows inside a circle.
  // Hover: one route fills with ink, top to a leaf (UX_PATH).
  // Pause motion (off for now): the tree sways a little from its root, like a mobile.
  'UX Design': (
    <g {...idle('rock', { o: '60px 18px', vb: true, amp: '2deg', off: true })}>
      {UX_EDGES.map(([a, b]) => {
        const [ax, ay] = UX_TREE[a]
        const [bx, by] = UX_TREE[b]
        const len = Math.hypot(bx - ax, by - ay)
        const ux = ((bx - ax) / len) * UX_R
        const uy = ((by - ay) / len) * UX_R
        return <line key={`e${a}${b}`} x1={r2(ax + ux)} y1={r2(ay + uy)} x2={r2(bx - ux)} y2={r2(by - uy)} />
      })}
      {UX_TREE.map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={UX_R} />
      ))}
      {UX_PATH.map((i, k) => (
        <circle
          key={`f${i}`}
          cx={UX_TREE[i][0]}
          cy={UX_TREE[i][1]}
          r={UX_R}
          fill="currentColor"
          stroke="none"
          {...m({ s0: 0, s: 1, d: k * UX_FILL_STEP })}
        />
      ))}
    </g>
  ),
  // Golden rectangles with their arcs: proportion (Simon's pick, /skill-art
  // UI 4, 2026-12-02). Motion in three beats (Simon, 2026-12-03): the whole
  // drawing first widens to both sides (1.1x from the centre), then grows in
  // height to top and bottom (1.15x, 700ms), then a straight diagonal draws
  // across the big left square (1500ms), from its top-right corner to its
  // bottom left. The diagonal sits outside the scaled groups, drawn straight
  // onto where those corners land after both grows (x 73.2 / 7.2, y 25.5 /
  // 94.5), so its measured length stays true. (Was: the right part slides out
  // as the frame widens to the right, /motion-lab 34; before that a zoom
  // towards the spiral's eye and the subdivision turning over, "bad".)
  'UI Design': (
    <>
      <g {...m({ sy: 1.15, o: '60px 60px', vb: true, d: 700 })}>
        {/* sy 1 and d 0 set on purpose: CSS custom properties inherit, so
            without them this group would also take the outer --sy / --d. */}
        <g {...m({ sx: 1.1, sy: 1, o: '60px 60px', vb: true, d: 0 })}>
          <rect x="12" y="30" width="96" height="60" />
          <path d="M72 30 V90 M72 67 H108" />
          <path d="M72 90 A 60 60 0 0 1 12 30" />
          {/* Pause motion (off for now): the small arc turns a little around its own
              centre, so it slides along its circle. */}
          <g {...idle('rock', { o: '72px 67px', vb: true, amp: '5deg', off: true })}>
            <path d="M72 30 A 36 36 0 0 1 108 67" />
          </g>
        </g>
      </g>
      <path d="M73.2 25.5 L7.2 94.5" data-draw="" style={{ '--d': '1500ms' }} />
    </>
  ),
  // A scale of circles resting on one line (Simon's pick, /skill-art Design
  // Systems 16, 2026-12-02; was 28, the 4x4 tile grid). Motion: all circles
  // swell 1.3x from the shared base, but in a rhythm (Simon, 2026-12-03: "not
  // all at the exact same pace"): the smallest starts first and is quickest,
  // each bigger one starts a beat later and grows longer, so they land one
  // after another like a scale being played. (Was all together, Simon: "more
  // bold and homogen"; before that 1.18x, smallest first.)
  // Pause motion (off for now): the circles settle onto the base in a slow wave, smallest
  // first.
  'Design Systems': (
    <>
      {[[8, 0, 900], [16, 140, 1150], [28, 280, 1400], [44, 420, 1700]].map(([r, d, dur]) => (
        <g key={r} {...idle('settle', { i: [8, 16, 28, 44].indexOf(r), st: '220ms', o: '50% 100%', off: true })}>
          <circle cx="60" cy={104 - r} r={r} {...m({ s: 1.3, o: '50% 100%', d, dur })} />
        </g>
      ))}
    </>
  ),
  // One idea, three versions: one solid, two dashed (Simon's pick,
  // /skill-art Prototyping 12, 2026-12-02). See ProtoArt.
  Prototyping: <ProtoArt />,
  // Focus brackets round a dot: zooming in on the real need (Simon's pick,
  // /skill-art Research 5, 2026-12-02). Hover: the brackets close in and the
  // ring widens.
  // Pause motion (off for now): the brackets ease in a touch and back, like focus settling.
  'User Research & Testing': (
    <>
      <g {...idle('focus', { fx: 1, fy: 1, off: true })}><path d="M20 40 V20 H40" {...m({ tx: 12, ty: 12 })} /></g>
      <g {...idle('focus', { fx: -1, fy: 1, off: true })}><path d="M80 20 H100 V40" {...m({ tx: -12, ty: 12 })} /></g>
      <g {...idle('focus', { fx: -1, fy: -1, off: true })}><path d="M100 80 V100 H80" {...m({ tx: -12, ty: -12 })} /></g>
      <g {...idle('focus', { fx: 1, fy: -1, off: true })}><path d="M40 100 H20 V80" {...m({ tx: 12, ty: -12 })} /></g>
      <circle cx="60" cy="60" r="10" {...m({ s: 1.6, d: 100 })} />
      <circle cx="60" cy="60" r="2" />
    </>
  ),
  // A burst of 48 rays of many lengths (Simon's pick, /skill-art AI 20,
  // 2026-12-02). Hover: the burst turns around its own centre while every ray
  // grows outward from its inner end. (Was turning around its bounding box's
  // centre, which sits right of the burst, so it drifted right; Simon.)
  // In both pauses the whole burst rocks a few degrees back and forth and
  // settles (data-idle="rock", Simon 2026-12-03).
  'AI Product Design': (
    <g {...idle('rock', { o: '60px 60px', vb: true, amp: '3deg' })}>
    <g {...m({ r: 45, o: '60px 60px', vb: true })}>
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2
        const r1 = 8
        const rr = 16 + ((i * 17) % 32)
        const x1 = r2(C + Math.cos(a) * r1)
        const y1 = r2(C + Math.sin(a) * r1)
        return (
          <line key={i} x1={x1} y1={y1} x2={r2(C + Math.cos(a) * rr)} y2={r2(C + Math.sin(a) * rr)} {...m({ s: 1.3, o: `${x1}px ${y1}px`, vb: true })} />
        )
      })}
    </g>
    </g>
  ),
  // A dense histogram of thin lines, a bell curve (Simon's pick, /skill-art
  // Data 9, 2026-12-02). Hover: the bars rise in a wave, left to right.
  // Pause motion (off for now): a slow ripple runs through the bars, left to right.
  'Data-Heavy Interfaces': (
    <>
      {Array.from({ length: 30 }, (_, i) => {
        const x = 16 + i * 3
        const h = 10 + Math.round(60 * Math.exp(-((i - 15) ** 2) / 50))
        return (
          <g key={i} {...idle('ripple', { i, st: '30ms', o: '50% 100%', off: true })}>
            <line x1={x} y1="100" x2={x} y2={100 - h} {...m({ sy: 1.35, o: '50% 100%', d: i * 18 })} />
          </g>
        )
      })}
    </>
  ),
  // Stacked layers: the layers a front end is built from. Hover: the layers
  // spread apart.
  // Pause motion: all layers hover up and down together, on the same slow
  // timing as AI Product Design (Simon, 2026-12-03).
  'Frontend Development': (
    <>
      {[36, 48, 60, 72, 84].map((y, i) => (
        <g key={y} {...idle('float')}>
          <polygon points={`60,${y - 18} 100,${y} 60,${y + 18} 20,${y}`} {...m({ ty: (i - 2) * 11 })} />
        </g>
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

// Draw-in lines ([data-draw]): strokes are non-scaling, so dashes count in
// screen px. Measure each path's on-screen length into --len (CSS runs the
// offset --len → 0), again when the art resizes.
function useDrawLengths(ref) {
  useLayoutEffect(() => {
    const svg = ref.current
    const paths = svg ? [...svg.querySelectorAll('[data-draw]')] : []
    if (!paths.length) return
    const measure = () => {
      paths.forEach((p) => {
        const m = p.getScreenCTM()
        const k = m ? Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) : 1
        p.style.setProperty('--len', `${Math.ceil(p.getTotalLength() * k) + 1}px`)
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(svg)
    return () => ro.disconnect()
  }, [ref])
}

function SkillArt({ name, className }) {
  const ref = useRef(null)
  useDrawLengths(ref)
  const art = LINE_ABSTRACT[name]
  if (!art) return null
  return (
    <svg
      ref={ref}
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
