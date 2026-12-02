/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from 'react'
import { R, Photo, LogoRow, k, NAME, ROLE, CITY, NOW, COPY, IMG, PROJECTS, LIFE, PORTRAIT, COMPANIES } from './kit'
import s from './refs2.module.css'

/**
 * Hero Lab round 2, variants 26-50: one new hero per reference 26-50 in
 * research/design/hero-references.html. Placeholder copy, no buttons.
 */

function useCycle(n, ms) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((x) => (x + 1) % n), ms)
    return () => clearInterval(id)
  }, [n, ms])
  return i
}

/* 26 · Linear release: a lit object above a two-tone line. */
function V26() {
  return (
    <section className={`${k.full} ${s.v26}`}>
      <R className={s.v26orb} aria-hidden="true"><i /><i /><i /></R>
      <R as="p" d={300} className={`type-body ${s.v26label}`}>Simon Knudsen, 2026</R>
      <R as="h1" d={450} className={`${k.big} ${s.v26title}`}><span className={s.lit}>Quietly</span> <span className={s.unlit}>better products</span></R>
    </section>
  )
}

/* 27 · Wispr Flow: two-tone line, a ribbon of words curving under it. */
function V27() {
  const ribbon = 'research · flows · interviews · prototypes · interfaces · design systems · front-end code · testing · '
  return (
    <section className={`${k.full} ${s.v27}`}>
      <R as="h1" className={`${k.big} ${s.v27title}`}><span className={k.faint}>Less noise,</span> more product.</R>
      <svg className={s.v27ribbon} viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
        <path id="v27path" d="M-100,320 C300,120 700,380 1000,220 S1500,120 1600,160" fill="none" />
        <text className={s.v27text}>
          <textPath href="#v27path">
            {ribbon.repeat(3)}
            <animate attributeName="startOffset" from="0%" to="-50%" dur="60s" repeatCount="indefinite" />
          </textPath>
        </text>
      </svg>
    </section>
  )
}

/* 28 · Proton: the name as a wordmark left, a two-tone paragraph and logos right. */
function V28() {
  return (
    <section className={`${k.page} ${s.v28}`}>
      <R as="h1" className={`${k.big} ${s.v28name}`}>Simon<br />Knudsen</R>
      <div className={s.v28right}>
        <R as="p" d={250} className={`type-heading ${k.m0}`}>My work on hard problems <span className={k.faint}>has led to products that feel simple to the people who use them.</span></R>
        <R d={450} className={s.v28tiles}>
          {COMPANIES.map((c) => <span key={c.name} className={s.v28tile} style={{ '--s': c.logoScale }}><c.Logo /></span>)}
        </R>
      </div>
    </section>
  )
}

/* 29 · COLLINS: one short line in a big empty page, a small proof row, an image peeking up. */
function V29() {
  return (
    <section className={`${k.full} ${s.v29}`}>
      <R as="h1" className={`${k.big} ${s.v29title}`}>Make it feel effortless.</R>
      <R as="p" d={350} className={`type-meta ${k.faint}`}>Five years at</R>
      <R as="p" d={450} className={`type-meta ${s.v29row}`}>{COMPANIES.map((c) => c.name).join('   ·   ')}</R>
      <R d={700} className={s.v29peek}><img src={IMG.whiteTable} alt="" /></R>
    </section>
  )
}

/* 30 · Runway: the name pressed into a soft surface, an info card in the corner. */
function V30() {
  return (
    <section className={`${k.full} ${s.v30}`}>
      <R as="h1" d={200} className={`${k.huge} ${s.v30name}`}>Simon<br />Knudsen</R>
      <R d={600} className={s.v30card}>
        <p className={`type-meta ${s.v30ink}`}>AARHUS, DENMARK<br />EST. 2021</p>
        <p className={`type-meta ${s.v30dim}`}>An ever-growing body of product work, designed to feel calm and to hold up in daily use.</p>
      </R>
    </section>
  )
}

/* 31 · Ghost wordmark: one word in relief, lit from the side as you move. */
function V31() {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--lx', `${((e.clientX - r.left) / r.width) * 100}%`)
  }
  return (
    <section ref={ref} className={`${k.full} ${s.v31}`} onPointerMove={onMove}>
      <R as="h1" className={`${k.huge} ${s.v31word}`}>knudsen</R>
      <R as="p" d={500} className={`type-meta ${s.v31meta}`}>Product designer · {CITY}</R>
    </section>
  )
}

/* 32 · KOBU: one word, edge to edge, a tiny row under it. */
function V32() {
  return (
    <section className={`${k.full} ${s.v32}`}>
      <R as="h1" className={s.v32word}>SIMON</R>
      <R d={400} className={s.v32row}>
        <span className={s.cap}>Product design</span><span className={s.cap}>Aarhus</span><span className={s.cap}>2021-2026</span>
      </R>
    </section>
  )
}

/* 33 · Danik Bartolini: the name stacked in two tones, a small line, a portrait. */
function V33() {
  return (
    <section className={`${k.page} ${s.v33}`}>
      <h1 className={s.v33name}>
        <R as="span" className={k.ink}>Simon</R>
        <R as="span" d={200} className={k.faint}>Knudsen</R>
      </h1>
      <R as="p" d={400} className={`type-body ${k.dim} ${s.v33line}`}>Product design rooted in research and finished in code.</R>
      <R d={600} className={s.v33portrait}><img src={PORTRAIT} alt="" /></R>
    </section>
  )
}

/* 34 · Ghost product row: a one-line statement, a row of tall images running off the edge. */
function V34() {
  return (
    <section className={s.v34}>
      <div className={s.v34head}>
        <div>
          <R as="h1" className={`type-heading ${k.m0}`}>A physical feel for digital products.</R>
          <R as="p" d={150} className={`type-body ${k.dim} ${k.m0}`}>Selected work, 2021 to now.</R>
        </div>
        <R d={250} className={s.v34arrows}><span>←</span><span>→</span></R>
      </div>
      <div className={s.v34row}>
        {PROJECTS.slice(0, 5).map((p, i) => (
          <R key={p.id} d={350 + i * 100} className={s.v34card}><img src={p.hero} alt="" /></R>
        ))}
      </div>
    </section>
  )
}

/* 35 · Ghost product hero: a small line, one object, a horizon of light. */
function V35() {
  return (
    <section className={`${k.full} ${s.v35}`}>
      <R as="h1" className={`type-heading ${s.v35title}`}>Own the whole product.</R>
      <R d={300} className={s.v35object}><img src={PROJECTS[1].thumb} alt="" /></R>
      <div className={s.v35horizon} aria-hidden="true" />
    </section>
  )
}

/* 36 · Vizcom: statement left, a line right, three large captioned photos. */
function V36() {
  const cards = [
    { src: IMG.whiteTable, t: 'Research', d: 'Talking to the people who use it' },
    { src: IMG.laptop, t: 'Design', d: 'Flows, interfaces and systems' },
    { src: IMG.imac, t: 'Build', d: 'Front-end code that ships it' },
  ]
  return (
    <section className={`${k.page} ${s.v36}`}>
      <div className={s.v36head}>
        <R as="h1" className={`type-title ${k.m0}`}>Bridging the gap from idea to product</R>
        <R as="p" d={200} className={`type-body ${k.dim} ${k.m0}`}>How I work, from the first interview to the shipped interface.</R>
      </div>
      <div className={s.v36cards}>
        {cards.map((c, i) => (
          <R key={c.t} d={350 + i * 120} className={s.v36card}>
            <img src={c.src} alt="" />
            <div><p className="type-body">{c.t}</p><p className="type-caption">{c.d}</p></div>
          </R>
        ))}
      </div>
    </section>
  )
}

/* 37 · Lovart cards: centred statement, three photos fanned like cards. */
function V37() {
  const cards = [IMG.spiral, IMG.hallway, IMG.frame]
  return (
    <section className={`${k.page} ${s.v37}`}>
      <R as="h1" className={`type-title ${k.m0}`}>Built for the people who use it</R>
      <div className={s.v37fan}>
        {cards.map((src, i) => (
          <div key={src} className={`${s.v37slot} ${s[`v37s${i}`]}`}>
            <R d={300 + i * 150} className={s.v37card}><img src={src} alt="" /></R>
          </div>
        ))}
      </div>
      <R as="p" d={800} className={`type-body ${s.v37cap}`}>Product design ↗</R>
    </section>
  )
}

/* 38 · Lovart scatter: a list of crafts in the middle, photos placed loosely around. */
function V38() {
  const crafts = ['user research', 'journey mapping', '/product-design', 'prototyping', 'design systems', 'front-end code']
  const pics = [[IMG.wall, 's0'], [IMG.laptop, 's1'], [IMG.geoShadow, 's2'], [IMG.fogForest, 's3']]
  return (
    <section className={`${k.page} ${s.v38}`}>
      <R as="p" className={`${s.cap} ${k.faint}`}>Skills</R>
      <R as="h1" d={100} className={`type-title ${s.v38title}`}>One designer for<br />the whole product</R>
      <div className={s.v38stage}>
        {pics.map(([src, c], i) => (
          <div key={c} className={`${s.v38pic} ${s[c]}`}><R d={400 + i * 120}><img src={src} alt="" /></R></div>
        ))}
        <R d={300} as="ul" className={s.v38list}>
          {crafts.map((c) => <li key={c} className={c.startsWith('/') ? s.v38on : ''}>{c}</li>)}
        </R>
      </div>
    </section>
  )
}

/* 39 · Biograph: small image tiles in an arc around a centred statement. */
function V39() {
  const tiles = [IMG.spiral, IMG.wave, IMG.frame, IMG.concrete, IMG.wall, IMG.lines, IMG.curved, IMG.water, IMG.mirror]
  return (
    <section className={`${k.full} ${s.v39}`}>
      <div className={s.v39arc}>
        {tiles.map((src, i) => {
          const a = -72 + (i / (tiles.length - 1)) * 144
          return (
            <div key={src} className={s.v39tile} style={{ '--a': `${a}deg`, '--r': `${-a}deg` }}>
              <R d={200 + i * 90}><img src={src} alt="" /></R>
            </div>
          )
        })}
      </div>
      <div className={s.v39center}>
        <R as="p" d={300} className={`${s.cap} ${k.faint}`}>What I do</R>
        <R as="h1" d={400} className={`type-title ${s.v39title}`}>The most considered product, end to end</R>
      </div>
    </section>
  )
}

/* 40 · Anima: an editorial grid of the work, big names, one grey line each. */
function V40() {
  const span = ['a', 'b', 'c', 'd', 'e']
  return (
    <section className={`${k.page} ${s.v40}`}>
      {PROJECTS.slice(0, 5).map((p, i) => (
        <R key={p.id} d={100 + i * 110} className={`${s.v40item} ${s[`v40${span[i]}`]}`}>
          <img src={p.hero} alt="" />
          <p className={`${s.cap} ${k.faint}`}>{p.tags[0]}</p>
          <h2 className={s.v40name}>{p.title.replace(' Website', '').replace(' In-Store Ordering App', '')}</h2>
          <p className={`type-caption ${k.dim}`}>{p.tags.slice(1, 3).join(', ')}</p>
        </R>
      ))}
    </section>
  )
}

/* 41 · MasterClass: huge statement overlapping a mosaic of life photos. */
function V41() {
  return (
    <section className={`${k.page} ${s.v41}`}>
      <div className={s.v41mosaic}>
        {LIFE.slice(0, 24).map((src, i) => <R key={src} d={200 + i * 30}><img src={src} alt="" /></R>)}
      </div>
      <R as="h1" className={s.v41title}>Simon<br />Knudsen</R>
      <R as="p" d={400} className={`type-body ${k.dim} ${s.v41sub}`}>Product designer. Work, notes and photos.</R>
    </section>
  )
}

/* 42 · Intercom: a centred statement over a dim grid of logos and photos. */
function V42() {
  const L = (name) => ({ logo: name })
  const cells = [LIFE[1], L('Lenus'), LIFE[3], LIFE[6], L('Beefit'), LIFE[9], L('Zliide'), LIFE[11], LIFE[13], L('Adtraction'), LIFE[15], LIFE[17]]
  return (
    <section className={`${k.full} ${s.v42}`}>
      <div className={s.v42grid} aria-hidden="true">
        {cells.map((c, i) =>
          c.logo
            ? <div key={i} className={s.v42logo}>{(() => { const co = COMPANIES.find((x) => x.name === c.logo); return co ? <co.Logo /> : c.logo })()}</div>
            : <div key={i} className={s.v42photo}><img src={c} alt="" /></div>,
        )}
      </div>
      <div className={s.v42center}>
        <R as="p" className={s.v42pill}>Five years</R>
        <R as="h1" d={150} className={`${k.big} ${s.v42title}`}>Good products from teams like yours</R>
      </div>
    </section>
  )
}

/* 43 · Square: black page, one rounded photo card holding the statement. */
function V43() {
  return (
    <section className={`${k.full} ${s.v43}`}>
      <R className={s.v43card}>
        <img src={IMG.hallway} alt="" />
        <h1 className={`type-title ${s.v43title}`}>Make your next product calm</h1>
      </R>
    </section>
  )
}

/* 44 · Atlas: the statement set straight on a full landscape. */
function V44() {
  return (
    <section className={`${k.full} ${s.v44}`}>
      <Photo src={IMG.fogMountain} tone="dark" zoom />
      <R as="h1" d={300} className={`${k.huge} ${s.v44title}`}>Built with care.<br />Ready to grow.</R>
    </section>
  )
}

/* 45 · Pentagram: a sentence with words that change, over changing photographs. */
function V45() {
  const what = ['products', 'design systems', 'interfaces', 'prototypes']
  const forWho = ['health tech', 'retail', 'adtech', 'teams']
  const photos = [IMG.axel, IMG.building, IMG.highrise, IMG.concreteSky]
  const i = useCycle(4, 3200)
  return (
    <section className={`${k.full} ${s.v45}`}>
      {photos.map((src, n) => (
        <div key={src} className={`${s.v45photo} ${n === i ? s.on : ''}`}><img src={src} alt="" /></div>
      ))}
      <R className={s.v45pill}>
        <span>I design</span>
        <b key={`w${i}`} className={s.v45word}>{what[i]} ⌄</b>
        <span>for</span>
        <b key={`f${i}`} className={s.v45word}>{forWho[i]} ⌄</b>
      </R>
      <R as="p" d={400} className={`type-meta ${s.v45cap}`}>{PROJECTS[i].title}<br /><span>{PROJECTS[i].tags.slice(0, 2).join(', ')}</span></R>
    </section>
  )
}

/* 46 · Studio Freight: stepped lines of type with a photo tucked into a gap. */
function V46() {
  return (
    <section className={`${k.full} ${s.v46}`}>
      <R as="p" className={`${s.cap} ${k.dim}`}>Approach</R>
      <h1 className={s.v46type}>
        <R as="span" d={100} className={s.v46l1}>I practice</R>
        <R as="span" d={250} className={s.v46l2}>the craft</R>
        <R as="span" d={400} className={s.v46l3}>of <span className={s.v46img}><img src={IMG.spiral} alt="" /></span></R>
        <R as="span" d={550} className={s.v46l4}>calm products</R>
      </h1>
    </section>
  )
}

/* 47 · Emil Kowalski: small name and role, then quiet text sections. */
function V47() {
  return (
    <section className={`${k.page} ${s.v47}`}>
      <R as="p" className="type-body"><span className={k.ink}>{NAME}</span><br /><span className={k.dim}>{ROLE}</span></R>
      <R d={200} className={s.v47block}>
        <p className={`type-body ${k.ink}`}>Today</p>
        <p className={`type-body ${k.dim}`}>{NOW}, on the coaching platform and its design system. Before that Beefit, Zliide and Adtraction.</p>
      </R>
      <R d={350} className={s.v47block}>
        <p className={`type-body ${k.ink}`}>Work</p>
        {PROJECTS.slice(0, 4).map((p) => (
          <p key={p.id} className="type-body"><span className={k.ink}>{p.title}</span><br /><span className={k.dim}>{p.tags.slice(0, 2).join(', ')}</span></p>
        ))}
      </R>
    </section>
  )
}

/* 48 · Jakub Krehel: one sentence with an inline link, then two short lists. */
function V48() {
  return (
    <section className={`${k.page} ${s.v48}`}>
      <R as="p" className={`type-body ${k.ink}`}>{NAME}</R>
      <R as="p" d={150} className={`type-body-lg ${k.dim} ${s.v48lead}`}>I'm a product designer at <a href="https://lenus.io" className={s.v48link}>Lenus</a>, building the coaching platform's product and design system.</R>
      <R d={300} className={s.v48cols}>
        <div><p className={`type-caption ${k.faint}`}>About</p><p className={`type-caption ${k.dim}`}>Five years in health tech, retail and adtech. I research, design and write the front-end code.</p></div>
        <div><p className={`type-caption ${k.faint}`}>Projects</p>{PROJECTS.slice(0, 5).map((p) => <p key={p.id} className="type-caption"><span className={k.ink}>{p.title}</span> <span className={k.faint}>{p.tags[0]}</span></p>)}</div>
      </R>
    </section>
  )
}

/* 49 · Linus Rogge: tiny monospace text in the top-left, the rest empty. */
function V49() {
  return (
    <section className={`${k.full} ${s.v49}`}>
      <R className={`${k.mono} ${s.v49text}`}>
        <p>{NAME}</p>
        <p>{ROLE} at Lenus</p>
        <p className={s.v49gap}>Email<br />LinkedIn<br />Work<br />Photos</p>
      </R>
      <p className={`${k.mono} ${s.v49foot}`}>[1]</p>
    </section>
  )
}

/* 50 · Rauno Freiberg: one small object on a grey field; drag it. */
function V50() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const drag = useRef(null)
  const down = (e) => { drag.current = { sx: e.clientX - pos.x, sy: e.clientY - pos.y }; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (drag.current) setPos({ x: e.clientX - drag.current.sx, y: e.clientY - drag.current.sy }) }
  const up = () => { drag.current = null }
  return (
    <section className={`${k.full} ${s.v50}`}>
      <div className={s.v50ruler} aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>
      <R className={s.v50stage}>
        <div className={s.v50card} style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }} onPointerDown={down} onPointerMove={move} onPointerUp={up}>
          <span className={s.v50plus}>+</span>
          <span className={`type-meta ${s.v50label}`}>{NAME}<br />{ROLE}</span>
        </div>
      </R>
      <p className={`type-meta ${k.faint} ${s.v50hint}`}>Drag the card</p>
    </section>
  )
}

export const REFS_2 = [
  { name: 'Lit object, two-tone line', ref: 'Linear 2022 release', C: V26 },
  { name: 'Two-tone line, word ribbon', ref: 'Wispr Flow', C: V27 },
  { name: 'Wordmark + two-tone + logo tiles', ref: 'Proton', C: V28 },
  { name: 'One line, proof row, image peek', ref: 'COLLINS', C: V29 },
  { name: 'Embossed name, corner card', ref: 'Runway', C: V30 },
  { name: 'Wordmark in relief, moving light', ref: 'Ghost', C: V31 },
  { name: 'One word, edge to edge', ref: 'KOBU', C: V32 },
  { name: 'Stacked two-tone name + portrait', ref: 'Danik Bartolini', C: V33 },
  { name: 'Statement + tall image row', ref: 'Ghost (product row)', C: V34 },
  { name: 'One object, horizon of light', ref: 'Ghost (product hero)', C: V35 },
  { name: 'Split + three captioned photos', ref: 'Vizcom', C: V36 },
  { name: 'Fanned photo cards', ref: 'Lovart', C: V37 },
  { name: 'Crafts list, scattered photos', ref: 'Lovart (scatter)', C: V38 },
  { name: 'Tiles in an arc', ref: 'Biograph', C: V39 },
  { name: 'Editorial work grid', ref: 'Anima', C: V40 },
  { name: 'Name over a photo mosaic', ref: 'MasterClass', C: V41 },
  { name: 'Statement over logo grid', ref: 'Intercom', C: V42 },
  { name: 'One photo card on black', ref: 'Square', C: V43 },
  { name: 'Huge type on a landscape', ref: 'Atlas', C: V44 },
  { name: 'Changing sentence over photos', ref: 'Pentagram', C: V45 },
  { name: 'Stepped type, photo in the gap', ref: 'Studio Freight', C: V46 },
  { name: 'Name, Today, Work', ref: 'Emil Kowalski', C: V47 },
  { name: 'One sentence, two lists', ref: 'Jakub Krehel', C: V48 },
  { name: 'Tiny mono corner', ref: 'Linus Rogge', C: V49 },
  { name: 'One object to drag', ref: 'Rauno Freiberg', C: V50 },
]
