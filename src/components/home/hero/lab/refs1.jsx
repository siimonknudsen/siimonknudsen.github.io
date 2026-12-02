/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from 'react'
import { R, Photo, LogoRow, InlineLogo, k, NAME, ROLE, CITY, NOW, FIELDS, COPY, IMG, PROJECTS, LIFE, PORTRAIT, COMPANIES } from './kit'
import s from './refs1.module.css'

/**
 * Hero Lab round 2, variants 1-25. Each one is a new hero built from one
 * reference in research/design/hero-references.html (same numbering).
 * Placeholder copy, no buttons, no lead paragraph.
 */

function useClock() {
  const f = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Copenhagen' }).format(new Date())
  const [t, setT] = useState(f)
  useEffect(() => {
    const id = setInterval(() => setT(f()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

/* 1 · Sana Labs: one centred statement, one grey line, logos. */
function V1() {
  return (
    <section className={`${k.page} ${s.v1}`}>
      <R as="h1" className={k.big}>{COPY.calm}</R>
      <R as="p" d={250} className={`type-body-lg ${k.dim} ${s.v1sub}`}>{NAME} · {ROLE} in Aarhus</R>
      <R d={500}><LogoRow className={s.v1logos} /></R>
    </section>
  )
}

/* 2 · ElevenLabs: statement left, small paragraph right, wide image panel. */
function V2() {
  return (
    <section className={`${k.page} ${s.v2}`}>
      <div className={s.v2top}>
        <R as="h1" className={`type-title ${k.m0}`}>{COPY.trust}</R>
        <R as="p" d={200} className={`type-body ${k.dim} ${k.m0}`}>
          {ROLE} with five years across health tech, retail and adtech. {NOW}.
        </R>
      </div>
      <R d={400} className={s.v2panel}><img src={IMG.laptopPlant} alt="" /></R>
    </section>
  )
}

/* 3 · Seed: statement set on a warm, dark photograph. */
function V3() {
  return (
    <section className={`${k.full} ${s.v3}`}>
      <Photo src={IMG.laptop} tone="bottom" zoom />
      <div className={s.v3text}>
        <R as="p" className={`type-meta ${k.mDim}`}>{NAME} · {ROLE}</R>
        <R as="h1" d={200} className={`${k.big} ${k.mInk}`}>{COPY.human}</R>
      </div>
    </section>
  )
}

/* 4 · Volander: one size of statement, then the work, edge to edge. */
function V4() {
  return (
    <section className={s.v4}>
      <R as="h1" className={`type-title ${k.m0} ${s.v4title}`}>
        {ROLE} working across health tech, retail and adtech.
      </R>
      <div className={s.v4grid}>
        {PROJECTS.slice(0, 2).map((p, i) => (
          <R key={p.id} d={300 + i * 150} className={s.v4cell}>
            <img src={p.hero} alt="" />
            <p className={`type-caption ${k.dim}`}>{p.title}</p>
          </R>
        ))}
      </div>
    </section>
  )
}

/* 5 · Chris Fairchild: the name at poster size, tiny labels around it. */
function V5() {
  return (
    <section className={`${k.full} ${s.v5}`}>
      <R as="p" className={`${s.cap} ${s.v5tl}`}>Product designer</R>
      <R as="p" d={100} className={`${s.cap} ${s.v5tr}`}>Aarhus, DK</R>
      <R as="h1" d={200} className={`${k.huge} ${s.v5name}`}>Simon<br />Knudsen</R>
      <R as="p" d={500} className={`${s.cap} ${s.v5bl}`}>(Selected work 2021-2026)</R>
      <R as="p" d={500} className={`${s.cap} ${s.v5br}`}>(Scroll)</R>
    </section>
  )
}

/* 6 · Solvstrom: a portrait in the centre, information in the corners. */
function V6() {
  return (
    <section className={`${k.full} ${s.v6}`}>
      <R as="p" className={`type-meta ${s.v6tl}`}><span className={k.ink}>{NAME}</span><br /><span className={k.dim}>{ROLE}</span></R>
      <R d={200} className={s.v6portrait}>
        <img src={PORTRAIT} alt="" />
        <span className={`type-caption ${k.mInk}`}>Work</span>
      </R>
      <R as="p" d={400} className={`type-meta ${k.dim} ${s.v6bl}`}>{CITY}</R>
      <R as="p" d={400} className={`type-meta ${k.dim} ${s.v6br}`}>© 2026</R>
    </section>
  )
}

/* 7 · Søren Schrøder: three sizes only; a statement and three square tiles. */
function V7() {
  return (
    <section className={`${k.page} ${s.v7}`}>
      <div className={s.v7head}>
        <R as="h1" className={`${s.v7title} ${k.m0}`}>{COPY.clear}</R>
        <R as="ul" d={200} className={`type-body ${k.dim} ${s.v7list}`}>
          {FIELDS.map((f) => <li key={f}>{f}</li>)}
        </R>
      </div>
      <div className={s.v7tiles}>
        {[IMG.geoShadow, IMG.spiral, IMG.wall].map((src, i) => (
          <R key={src} d={350 + i * 120} className={s.v7tile}><img src={src} alt="" /></R>
        ))}
      </div>
    </section>
  )
}

/* 8 · Rehtrew: two-line statement, two small columns, a photo cropped by the fold. */
function V8() {
  return (
    <section className={`${k.page} ${s.v8}`}>
      <R as="h1" className={`type-title ${k.m0}`}><span className={k.faint}>Design engineering</span><br />for products that have to work</R>
      <div className={s.v8cols}>
        <R d={250}><p className="type-caption">What I do</p><p className={`type-caption ${k.dim}`}>Research, interfaces, design systems and the front-end code that ships them.</p></R>
        <R d={350}><p className="type-caption">Currently</p><p className={`type-caption ${k.dim}`}>{NOW}, in Aarhus.</p></R>
      </div>
      <R d={500} className={s.v8photo}><img src={IMG.concreteSky} alt="" /></R>
    </section>
  )
}

/* 9 · Cronicle: centred statement, the product rising from the bottom edge. */
function V9() {
  return (
    <section className={`${k.full} ${s.v9}`}>
      <R as="p" className={`${s.cap} ${k.faint}`}>Simon Knudsen</R>
      <R as="h1" d={150} className={`${k.big} ${s.v9title}`}>One day you'll be glad the product felt this calm.</R>
      <R as="p" d={350} className={`type-body ${k.dim}`}>Product design, research to shipped code.</R>
      <R d={600} className={s.v9device}><img src={PROJECTS[1].hero} alt="" /></R>
    </section>
  )
}

/* 10 · Marc Kuiper: slow light behind big type, on black. */
function V10() {
  return (
    <section className={`${k.full} ${s.v10}`}>
      <div className={s.v10light} aria-hidden="true"><i /><i /><i /></div>
      <R as="h1" d={300} className={`${k.big} ${s.v10title}`}>{COPY.less}</R>
      <R as="p" d={600} className={`type-meta ${k.dim} ${s.v10meta}`}>{NAME} · {CITY}</R>
    </section>
  )
}

/* 11 · plkv.works: a large two-tone paragraph with logos inside the sentence. */
function V11() {
  const [lenus, beefit, zliide, adtraction] = COMPANIES
  return (
    <section className={`${k.page} ${s.v11}`}>
      <R as="h1" className={`type-heading ${k.m0} ${s.v11text}`}>
        <span className={k.faint}>I'm Simon, a product designer in Aarhus. Right now I design at </span>
        <InlineLogo c={lenus} /> Lenus
        <span className={k.faint}>. Before that I worked at </span>
        <InlineLogo c={beefit} /> Beefit<span className={k.faint}>, </span>
        <InlineLogo c={zliide} /> Zliide<span className={k.faint}> and </span>
        <InlineLogo c={adtraction} /> Adtraction<span className={k.faint}>.</span>
      </R>
      <R as="p" d={300} className={`type-heading ${k.faint} ${s.v11more}`}>I care about the part nobody notices: the product just feels right.</R>
    </section>
  )
}

/* 12 · Vucko: huge statement, small corners, local time. */
function V12() {
  const t = useClock()
  return (
    <section className={`${k.full} ${s.v12}`}>
      <R as="p" className={`type-meta ${k.dim} ${s.v12meta}`}>Aarhus <span className={k.tab}>{t}</span></R>
      <R as="h1" d={150} className={`${k.huge} ${s.v12title}`}>Calm<br />software.</R>
      <div className={s.v12bottom}>
        <R as="p" d={450} className={`type-caption ${s.v12para}`}><span className={k.ink}>Simon Knudsen designs digital products. </span><span className={k.dim}>Interfaces, systems and the code behind them, for teams in health tech, retail and adtech.</span></R>
        <R as="p" d={600} className={`type-meta ${k.dim}`}>(Scroll)</R>
      </div>
    </section>
  )
}

/* 13 · metic.: the name left, a short bio right, a personal photo below. */
function V13() {
  return (
    <section className={`${k.page} ${s.v13}`}>
      <div className={s.v13top}>
        <R as="h1" className={`${k.big} ${s.v13name}`}>Simon Knudsen.</R>
        <R as="p" d={200} className={`type-body-lg ${k.dim} ${k.m0}`}>Product designer from Aarhus. I do both: the look and the inner workings, from research to shipped code.</R>
      </div>
      <div className={s.v13bottom}>
        <R d={400} className={s.v13photo}><img src={LIFE[0]} alt="" /></R>
        <R as="p" d={550} className={`type-body ${k.dim} ${s.v13story}`}>
          It started with a question I couldn't let go of: why do so many products feel harder than they need to? Placeholder story, to be written by Simon.
        </R>
      </div>
    </section>
  )
}

/* 14 · Base: lines stepping down in ink. */
function V14() {
  return (
    <section className={`${k.page} ${s.v14}`}>
      <h1 className={`${k.big} ${s.v14title}`}>
        <R as="span" className={k.ink}>Calm software</R>
        <R as="span" d={200} className={k.faint}>for complex</R>
        <R as="span" d={400} className={k.ghost}>work.</R>
      </h1>
    </section>
  )
}

/* 15 · Mouthwash: an image plate first, the statement under it at full width. */
function V15() {
  return (
    <section className={`${k.page} ${s.v15}`}>
      <R className={s.v15plate}><img src={IMG.darkRoom} alt="" /></R>
      <R as="h1" d={300} className={`type-title ${s.v15title}`}>Simon Knudsen is a product designer making calm, considered software for teams who care how it feels.</R>
    </section>
  )
}

/* 16 · Cosmos: two short sentences and nothing else. */
function V16() {
  return (
    <section className={`${k.full} ${s.v16}`}>
      <R as="p" className={`type-heading ${k.m0}`}>Simon designs products.<br />Carefully, end to end.</R>
      <R as="p" d={500} className={`type-heading ${k.faint} ${k.m0}`}>The rest is in the work.</R>
    </section>
  )
}

/* 17 · Cosmos intro: one sentence, words placed far apart, arriving one by one. */
function V17() {
  const words = ['Simon', 'designs', 'the', 'quiet', 'parts', 'of', 'software.']
  const spots = [[6, 10], [40, 22], [70, 14], [18, 48], [56, 56], [82, 44], [30, 78]]
  return (
    <section className={`${k.page} ${s.v17}`}>
      <div className={s.v17panel}>
        {words.map((w, i) => (
          <R as="span" key={w} d={300 + i * 380} className={`type-heading ${s.v17word}`} style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }}>{w}</R>
        ))}
      </div>
    </section>
  )
}

/* 18 · Wix Studio: huge two-line statement, a bottom row with text, image and logos. */
function V18() {
  return (
    <section className={`${k.full} ${s.v18}`}>
      <R as="h1" className={`${k.huge} ${s.v18title}`}>Design on<br />a human scale</R>
      <div className={s.v18row}>
        <R as="p" d={350} className={`type-body-lg ${k.dim} ${s.v18para}`}>Product design for teams in health tech, retail and adtech, from first research to the shipped interface.</R>
        <R d={500} className={s.v18card}><img src={PROJECTS[0].thumb} alt="" /></R>
      </div>
      <R d={650} className={s.v18logos}><LogoRow h={16} /></R>
    </section>
  )
}

/* 19 · Chronicle: dark, a light from the top, the statement arrives out of a blur. */
function V19() {
  return (
    <section className={`${k.full} ${s.v19}`}>
      <div className={s.v19glow} aria-hidden="true" />
      <h1 className={`${k.big} ${s.v19title}`}><span className={s.v19a}>Every good product </span><span className={s.v19b}>starts with a question.</span></h1>
      <div className={s.v19screen}><img src={PROJECTS[2].hero} alt="" /></div>
    </section>
  )
}

/* 20 · Sequence: a soft bloom of light, faint rings, one short line. */
function V20() {
  return (
    <section className={`${k.full} ${s.v20}`}>
      <div className={s.v20bloom} aria-hidden="true" />
      <div className={s.v20rings} aria-hidden="true" />
      <R as="h1" d={200} className={`type-title ${s.v20title}`}>From first sketch to shipped code</R>
      <R as="p" d={450} className={`type-body ${k.dim}`}>Simon Knudsen, product designer</R>
    </section>
  )
}

/* 21 · Fey: one glowing object on black. */
function V21() {
  return (
    <section className={`${k.full} ${s.v21}`}>
      <R className={s.v21object}><img src={PORTRAIT} alt="" /></R>
      <R as="h1" d={300} className={`type-heading ${s.v21title}`}>Hi, I'm Simon.</R>
      <R as="p" d={500} className={`type-body ${k.dim} ${k.m0}`}>I design products that feel calm to use.</R>
    </section>
  )
}

/* 22 · Antimetal: a ring of light over a horizon, almost no words. */
function V22() {
  const dots = Array.from({ length: 96 }, (_, i) => i)
  return (
    <section className={`${k.full} ${s.v22}`}>
      <div className={s.v22horizon} aria-hidden="true" />
      <div className={s.v22ring} aria-hidden="true">
        {dots.map((i) => {
          const a = (i / dots.length) * 360
          const o = Math.max(0.08, Math.abs(Math.cos((a * Math.PI) / 180)))
          return <span key={i} style={{ '--a': `${a}deg`, '--o': o, '--sz': `${2 + o * 3}px` }} />
        })}
      </div>
      <R as="p" d={800} className={`type-meta ${s.v22name}`}>Simon Knudsen · Product designer</R>
    </section>
  )
}

/* 23 · xAI: grey statement left, a beam of light from the right, a bottom row. */
function V23() {
  return (
    <section className={`${k.full} ${s.v23}`}>
      <div className={s.v23beam} aria-hidden="true" />
      <R as="p" className={`${s.cap} ${k.faint}`}>[ Product design ]</R>
      <R as="h1" d={200} className={`${k.big} ${s.v23title}`}>Understand the<br />problem first</R>
      <div className={s.v23row}>
        <R as="p" d={500} className={`type-meta ${k.dim}`}>↓</R>
        <R as="p" d={600} className={`type-caption ${s.v23para}`}>Good products come from understanding people before drawing screens. I work from research to shipped code.</R>
      </div>
    </section>
  )
}

/* 24 · Sui: a headline that types itself in, faint on black. */
function V24() {
  const text = 'The whole product, end to end'
  const [n, setN] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0))
  useEffect(() => {
    if (n >= text.length) return
    const id = setTimeout(() => setN(n + 1), n === 0 ? 700 : 60)
    return () => clearTimeout(id)
  }, [n])
  return (
    <section className={`${k.full} ${s.v24}`}>
      <h1 className={`${k.big} ${s.v24title}`} aria-label={text}>
        <span className={s.v24on}>{text.slice(0, n)}</span><span className={s.v24caret} aria-hidden="true" />
        <span className={s.v24off}>{text.slice(n)}</span>
      </h1>
    </section>
  )
}

/* 25 · Linear Method: a small label, a huge centred statement, line art below. */
function V25() {
  return (
    <section className={`${k.full} ${s.v25}`}>
      <R as="p" className={`${s.cap} ${k.faint}`}>The Simon Knudsen method</R>
      <R as="h1" d={150} className={`${k.huge} ${s.v25title}`}>Practices for<br />calm products</R>
      <R as="p" d={350} className={`type-body ${k.dim} ${s.v25sub}`}>There's a lost art to building software that feels effortless. These are the ideas my work is built on.</R>
      <svg className={s.v25art} viewBox="0 0 600 300" aria-hidden="true">
        <circle cx="230" cy="300" r="200" />
        <circle cx="370" cy="300" r="200" />
        <circle className={s.v25arc} cx="370" cy="300" r="200" />
      </svg>
    </section>
  )
}

export const REFS_1 = [
  { name: 'One centred statement + logos', ref: 'Sana Labs', C: V1 },
  { name: 'Statement / paragraph + image panel', ref: 'ElevenLabs', C: V2 },
  { name: 'Statement on a warm photo', ref: 'Seed', C: V3 },
  { name: 'One size, then the work', ref: 'Volander', C: V4 },
  { name: 'Poster-size name, tiny labels', ref: 'Chris Fairchild', C: V5 },
  { name: 'Portrait centre, corners', ref: 'Solvstrom', C: V6 },
  { name: 'Three sizes, three tiles', ref: 'Søren Schrøder', C: V7 },
  { name: 'Statement, columns, cropped photo', ref: 'Rehtrew', C: V8 },
  { name: 'Centred line, product rising', ref: 'Cronicle', C: V9 },
  { name: 'Slow light behind type', ref: 'Marc Kuiper', C: V10 },
  { name: 'Logos inside the sentence', ref: 'plkv.works', C: V11 },
  { name: 'Huge statement, corners, clock', ref: 'Vucko', C: V12 },
  { name: 'Name + bio + personal photo', ref: 'metic.', C: V13 },
  { name: 'Lines step down in ink', ref: 'Base', C: V14 },
  { name: 'Image plate, then statement', ref: 'Mouthwash Studio', C: V15 },
  { name: 'Two quiet sentences', ref: 'Cosmos', C: V16 },
  { name: 'Scattered sentence', ref: 'Cosmos (intro)', C: V17 },
  { name: 'Human scale, bottom row', ref: 'Wix Studio', C: V18 },
  { name: 'Light from above, blur', ref: 'Chronicle', C: V19 },
  { name: 'Bloom and rings', ref: 'Sequence', C: V20 },
  { name: 'One glowing object', ref: 'Fey', C: V21 },
  { name: 'Ring of light', ref: 'Antimetal', C: V22 },
  { name: 'Beam of light', ref: 'xAI', C: V23 },
  { name: 'Typed headline', ref: 'Sui', C: V24 },
  { name: 'Method + line art', ref: 'Linear Method', C: V25 },
]
