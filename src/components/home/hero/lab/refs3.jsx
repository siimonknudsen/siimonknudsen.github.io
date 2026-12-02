/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from 'react'
import { R, InlineLogo, k, NAME, ROLE, CITY, NOW, IMG, PROJECTS, PORTRAIT, COMPANIES } from './kit'
import FigmaHero from '../InlineHero'
import s from './refs3.module.css'

/**
 * Hero Lab round 2, variants 51-80: one new hero per product-designer
 * portfolio from the research list (research/design/10-designer-portfolios.md).
 * Placeholder copy, no buttons. Facts used: name, role, city, companies and
 * their periods (companies.js), project titles and tags (projects.js).
 */

const [LENUS, BEEFIT, ZLIIDE, ADTRACTION] = COMPANIES
const years = (c) => c.period.replace(' — ', '-').replace('Present', 'now')

function useClock() {
  const f = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Copenhagen' }).format(new Date())
  const [t, setT] = useState(f)
  useEffect(() => {
    const id = setInterval(() => setT(f()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

/* 51 · Brian Lovin: one centred sentence on an empty black screen. */
function V51() {
  return (
    <section className={`${k.full} ${s.dark} ${s.v51}`}>
      <R className={s.v51avatar}><img src={PORTRAIT} alt="" /></R>
      <R as="p" d={150} className={`type-body ${s.wInk}`}>{NAME}</R>
      <R as="p" d={250} className={`type-body ${s.wDim} ${s.v51bio}`}>Product designer in Aarhus. Designing calm software at Lenus.</R>
    </section>
  )
}

/* 52 · Paco Coursey: a three-column index as the whole hero, one size. */
function V52() {
  const cols = [
    ['Building', ['Lenus coaching platform', 'Lenus design system']],
    ['Projects', PROJECTS.slice(0, 4).map((p) => p.title)],
    ['Writing', ['Notes on calm software', 'Designing with tokens']],
  ]
  return (
    <section className={`${k.page} ${s.v52}`}>
      <R as="p" className={`type-body ${k.ink}`}>{NAME}</R>
      <div className={s.v52cols}>
        {cols.map(([h, items], i) => (
          <R key={h} d={200 + i * 150}>
            <p className={`type-caption ${k.faint}`}>{h}</p>
            {items.map((t) => <p key={t} className="type-body">{t}</p>)}
          </R>
        ))}
      </div>
    </section>
  )
}

/* 53 · Rasmus Andersson: hello top-left, nav top-right, a bio as a column. */
function V53() {
  return (
    <section className={`${k.full} ${s.v53}`}>
      <R as="h1" className={`type-heading ${k.m0}`}>Hello, I'm Simon</R>
      <R as="ul" d={100} className={`type-caption ${s.v53nav}`}><li><i />Work</li><li>About</li><li>Notes</li><li>Contact</li></R>
      <div className={s.v53cols}>
        <R d={250}><p className={`type-caption ${k.faint}`}>Projects</p>{PROJECTS.slice(0, 5).map((p) => <p key={p.id} className="type-caption">{p.title}</p>)}</R>
        <R d={350}><p className={`type-caption ${k.faint}`}>Notes</p><p className="type-caption">On calm software</p><p className="type-caption">Tokens all the way down</p><p className="type-caption">Research before pixels</p></R>
        <R d={450} as="p" className={`type-heading ${s.v53bio}`}>I design and build digital products, and the systems that keep them consistent.</R>
      </div>
    </section>
  )
}

/* 54 · Benji Taylor: name, an updated-on stamp, one small paragraph, space. */
function V54() {
  return (
    <section className={`${k.full} ${s.v54}`}>
      <R as="p" className={`type-caption ${k.ink}`}>{NAME} <span className={k.faint}>Updated 1 Dec 2026</span></R>
      <R as="p" d={200} className={`type-caption ${k.dim} ${s.v54p}`}>Product designer at Lenus, designing the coaching platform and its design system. Before that I worked at Beefit, Zliide and Adtraction, across health tech, retail and adtech.</R>
    </section>
  )
}

/* 55 · Josh Puckett: a narrow column, bold company names, a projects list. */
function V55() {
  return (
    <section className={`${k.page} ${s.v55}`}>
      <R as="p" className={`type-body ${k.faint}`}>@simonknudsen</R>
      <R as="p" d={150} className={`type-body ${k.dim}`}>I'm a product designer. Right now I'm at <b className={k.ink}>Lenus</b>, where I design the coaching platform end to end. Before that I was at <b className={k.ink}>Beefit</b>, <b className={k.ink}>Zliide</b> and <b className={k.ink}>Adtraction</b>.</R>
      <R d={300} className={s.v55list}>
        <p className={`type-body ${k.ink}`}>Projects</p>
        {PROJECTS.slice(0, 4).map((p) => <p key={p.id} className="type-body"><span className={k.ink}>{p.title}</span><br /><span className={k.faint}>{p.tags.slice(0, 2).join(', ')}</span></p>)}
      </R>
    </section>
  )
}

/* 56 · Ryo Lu: one live status sentence, tiny mono metadata, a page-curl corner. */
function V56() {
  const t = useClock()
  return (
    <section className={`${k.full} ${s.v56}`}>
      <div className={s.v56curl} aria-hidden="true" />
      <R as="h1" className={`${k.big} ${s.v56title}`}>Simon is <u>designing</u> calm software in <u>Aarhus</u>.</R>
      <R d={300} className={`${k.mono} ${s.v56meta}`}>
        <p>LOCAL<br />{t}</p><p>NOW<br />LENUS</p><p>FIELD<br />HEALTH TECH</p><p>SINCE<br />2021</p>
      </R>
    </section>
  )
}

/* 57 · Evil Rabbit: one small mark on black. */
function V57() {
  return (
    <section className={`${k.full} ${s.dark} ${s.v57}`}>
      <R className={s.v57mark}>SK</R>
    </section>
  )
}

/* 58 · Anthony Hobday: monospace ledger with right-aligned counts. */
function V58() {
  return (
    <section className={`${k.page} ${s.v58}`}>
      <R as="p" className={s.v58head}>{NAME}</R>
      <R as="p" d={100} className={s.v58dim}>Product designer at Lenus. Selected projects:</R>
      <R d={250} className={s.v58table}>
        {PROJECTS.map((p) => (
          <p key={p.id}><span>{p.title}</span><span className={s.v58dim}>{p.tags.length} disciplines</span></p>
        ))}
      </R>
    </section>
  )
}

/* 59 · Alex Widua: two lines at the top-left. That's all. */
function V59() {
  return (
    <section className={`${k.page} ${s.v59}`}>
      <R as="p" className={`type-body ${k.ink}`}>{NAME}<br /><span className={k.dim}>Designer</span></R>
      <R as="p" d={200} className={`type-body ${k.faint}`}>simonoverlund@hotmail.com</R>
    </section>
  )
}

/* 60 · Michael Villar: a small centred block, white name, grey everything else. */
function V60() {
  return (
    <section className={`${k.full} ${s.dark} ${s.v60}`}>
      <R className={s.v60block}>
        <p className={`type-body ${s.wInk}`}>{NAME}</p>
        <p className={`type-body ${s.wDim}`}>Product designer at Lenus</p>
        <p className={`type-body ${s.wDim} ${s.v60gap}`}>Elsewhere<br /><span className={s.wInk}>LinkedIn · Email</span></p>
        <p className={`type-body ${s.wDim} ${s.v60gap}`}>Pages<br /><span className={s.wInk}>Work · About · Archive</span></p>
        <p className={`type-body ${s.wDim} ${s.v60gap}`}>Previously Beefit, Zliide and Adtraction.</p>
      </R>
    </section>
  )
}

/* 61 · Fabian Schultz: name, a linked bio, a year / role timeline. */
function V61() {
  return (
    <section className={`${k.page} ${s.v61}`}>
      <R as="p" className={`type-body ${k.ink}`}>{NAME}<br /><span className={k.dim}>{ROLE}</span></R>
      <R as="p" d={150} className={`type-body ${k.dim} ${s.v61bio}`}>I design products at <a className={s.link}>Lenus</a> and build the design system behind them. I care about research, clear interfaces and the code that ships them.</R>
      <R d={300} className={s.v61table}>
        {COMPANIES.map((c) => (
          <p key={c.name} className="type-body"><span className={k.faint}>{years(c)}</span><span className={k.ink}>{c.name}</span><span className={k.dim}>{c.industry}</span></p>
        ))}
      </R>
    </section>
  )
}

/* 62 · Karri Saarinen: narrow 14px column, links, an about, notes as titles. */
function V62() {
  return (
    <section className={`${k.page} ${s.v62}`}>
      <R as="p" className={`type-caption ${k.ink}`}>{NAME}</R>
      <R as="p" d={100} className={`type-caption ${k.faint}`}>LinkedIn · Email · Theme</R>
      <R d={200} className={s.v62block}><p className={`type-caption ${k.ink}`}>About me</p><p className={`type-caption ${k.dim}`}>Product designer in Aarhus, working at Lenus. Five years across health tech, retail and adtech.</p></R>
      <R d={300} className={s.v62block}>
        <p className={`type-caption ${k.ink}`}>Notes on building</p>
        {['Start with the question', 'Design in the browser early', 'One token, one meaning', 'Calm beats clever'].map((n) => <p key={n} className={`type-caption ${k.dim}`}>{n}</p>)}
      </R>
    </section>
  )
}

/* 63 · Christophe Tauziet: a moody portrait under a spotlight, a soft hello. */
function V63() {
  return (
    <section className={`${k.full} ${s.dark} ${s.v63}`}>
      <div className={s.v63spot} aria-hidden="true" />
      <R className={s.v63portrait}><img src={PORTRAIT} alt="" /></R>
      <R as="p" d={300} className={`type-caption ${s.wDim}`}>Hi, I'm Simon</R>
      <R as="h1" d={400} className={`type-body-lg ${s.wInk} ${s.v63line}`}>I design products that people use every day, and build the systems behind them.</R>
      <R d={700} className={s.v63work}><img src={PROJECTS[0].hero} alt="" /></R>
    </section>
  )
}

/* 64 · Karolis Kosas: one sentence, then straight into the first project. */
function V64() {
  return (
    <section className={`${k.page} ${s.v64}`}>
      <R as="h1" className={`type-title ${k.m0} ${s.v64title}`}>Simon Knudsen is a product designer at Lenus, previously Beefit and Zliide.</R>
      <div className={s.v64project}>
        <R d={300}><p className={`type-title ${s.v64name}`}>{PROJECTS[0].title}</p><p className={`type-caption ${k.dim}`}>{PROJECTS[0].tags.join(', ')}</p></R>
        <R d={450} className={s.v64img}><img src={PROJECTS[0].hero} alt="" /></R>
      </div>
    </section>
  )
}

/* 65 · Hayden Bleasel: the nav on the name's line, then a linked bio. */
function V65() {
  return (
    <section className={`${k.page} ${s.v65}`}>
      <R className={s.v65line}><p className={`type-body ${k.ink}`}>{NAME}</p><p className={`type-body ${k.faint}`}>Work · About · Archive</p></R>
      <R as="p" d={150} className={`type-body ${k.dim}`}>I'm a product designer at <a className={s.link}>Lenus</a>, designing the coaching platform end to end.</R>
      <R as="p" d={250} className={`type-body ${k.dim}`}>Before that I designed branded apps at <a className={s.link}>Beefit</a>, in-store tools at <a className={s.link}>Zliide</a> and websites at <a className={s.link}>Adtraction</a>.</R>
    </section>
  )
}

/* 66 · Raphael Salaja: inline logos in the bio, project names preview on hover. */
function V66() {
  const [hover, setHover] = useState(null)
  return (
    <section className={`${k.page} ${s.v66}`}>
      <R as="p" className={`type-caption ${k.ink}`}>{NAME}<br /><span className={k.faint}>Product designer</span></R>
      <R as="p" d={150} className={`type-caption ${k.dim} ${s.v66bio}`}>
        Designing at <InlineLogo c={LENUS} /> <span className={k.ink}>Lenus</span>. Before: <InlineLogo c={BEEFIT} /> <span className={k.ink}>Beefit</span>, <InlineLogo c={ZLIIDE} /> <span className={k.ink}>Zliide</span>, <InlineLogo c={ADTRACTION} /> <span className={k.ink}>Adtraction</span>.
      </R>
      <R d={300} className={s.v66list}>
        {PROJECTS.map((p, i) => (
          <p key={p.id} className="type-caption" onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
            <span className={k.ink}>{p.title}</span> <span className={k.faint}>{p.tags[0]}</span>
            {hover === i && <img src={p.thumb} alt="" className={s.v66thumb} />}
          </p>
        ))}
      </R>
    </section>
  )
}

/* 67 · Mike Matas: name and year big, links right, a sideways timeline. */
function V67() {
  const items = [
    ['2025', 'Lenus', IMG.imac], ['2024', 'Beefit', IMG.laptopPlant], ['2023', 'Zliide', PROJECTS[0].thumb],
    ['2022', 'Adtraction', PROJECTS[3].thumb], ['2021', 'Adtraction', PROJECTS[4].thumb],
  ]
  return (
    <section className={s.v67}>
      <div className={s.v67head}>
        <R as="h1" className={s.v67name}>{NAME}<br /><span className={k.faint}>2026</span></R>
        <R as="ul" d={150} className={`type-body-lg ${s.v67links}`}><li>Work</li><li>About</li><li>Contact</li></R>
      </div>
      <div className={s.v67track}>
        {items.map(([y, c, src], i) => (
          <R key={y + c} d={300 + i * 100} className={s.v67item}>
            <img src={src} alt="" />
            <p className="type-caption"><span className={k.faint}>{y}</span> {c}</p>
          </R>
        ))}
      </div>
    </section>
  )
}

/* 68 · Matt Rothenberg: a large intro with one crossed-out word. */
function V68() {
  return (
    <section className={`${k.page} ${s.v68}`}>
      <R as="p" className={`type-caption ${k.faint}`}>Home / Work / Notes</R>
      <R as="h1" d={150} className={`type-heading ${s.v68title}`}>Hi, I'm Simon. I make <s className={k.faint}>complicated</s> software feel simple, from Aarhus.</R>
    </section>
  )
}

/* 69 · Ludwig Pettersson: one interactive object and one sentence. */
function V69() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    c.width = 400 * dpr
    c.height = 400 * dpr
    ctx.scale(dpr, dpr)
    const color = getComputedStyle(c).color
    let mx = 200
    let my = 200
    let raf
    const onMove = (e) => {
      const r = c.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    c.addEventListener('pointermove', onMove)
    const draw = () => {
      ctx.clearRect(0, 0, 400, 400)
      ctx.fillStyle = color
      for (let y = 10; y < 400; y += 20) {
        for (let x = 10; x < 400; x += 20) {
          const d = Math.hypot(x - mx, y - my)
          const r = Math.max(0.6, 5 - d / 40)
          ctx.globalAlpha = Math.max(0.15, 1 - d / 260)
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); c.removeEventListener('pointermove', onMove) }
  }, [])
  return (
    <section className={`${k.full} ${s.v69}`}>
      <R><canvas ref={ref} className={s.v69canvas} aria-label="Dot field that follows the pointer" /></R>
      <R as="p" d={300} className={`type-body ${k.dim} ${s.v69line}`}>Simon Knudsen designs products at <b className={k.ink}>Lenus</b>, previously <b className={k.ink}>Beefit</b> and <b className={k.ink}>Zliide</b>.</R>
    </section>
  )
}

/* 70 · Nick Clement: a promise line arriving letter by letter, a big work image. */
function V70() {
  const line = 'Complex ideas, made calm'
  return (
    <section className={`${k.page} ${s.v70}`}>
      <R as="p" className={`type-caption ${k.dim}`}>{NAME}</R>
      <h1 className={`type-heading ${s.v70title}`} aria-label={line}>
        {line.split('').map((ch, i) => <span key={i} aria-hidden="true" style={{ '--d': `${200 + i * 35}ms` }}>{ch === ' ' ? ' ' : ch}</span>)}
      </h1>
      <R d={900} className={s.v70img}><img src={PROJECTS[2].hero} alt="" /></R>
    </section>
  )
}

/* 71 · David Fiz: tiny caps nav, the work tiled edge to edge. */
function V71() {
  const tiles = [PROJECTS[0].hero, IMG.laptop, PROJECTS[1].hero, PROJECTS[3].hero, IMG.whiteTable, PROJECTS[2].hero]
  return (
    <section className={s.v71}>
      <R className={s.v71nav}><span>SIMON KNUDSEN</span><span>WORK · INFO · CONTACT</span></R>
      <div className={s.v71grid}>
        {tiles.map((src, i) => <R key={i} d={150 + i * 80} className={s[`v71t${i}`]}><img src={src} alt="" /></R>)}
      </div>
    </section>
  )
}

/* 72 · Adam Whitcroft: bold name, short bio, a 2x2 grid of big tiles. */
function V72() {
  return (
    <section className={`${k.page} ${s.v72}`}>
      <R as="h1" className={`type-heading ${k.m0} ${s.v72name}`}>{NAME}</R>
      <R as="p" d={100} className={`type-body ${k.dim} ${s.v72bio}`}>Product designer. I've designed for four companies so far; here they are.</R>
      <div className={s.v72grid}>
        {COMPANIES.map((c, i) => (
          <R key={c.name} d={250 + i * 100} className={s.v72tile} style={{ '--s': c.logoScale }}><c.Logo /></R>
        ))}
      </div>
    </section>
  )
}

/* 73 · Jordan Hughes: name and nav, one intro line, a project, small real counts. */
function V73() {
  return (
    <section className={`${k.page} ${s.v73}`}>
      <R className={s.v73top}><p className="type-body">{NAME}</p><p className={`type-body ${k.dim}`}>Work · About · Contact</p></R>
      <R as="h1" d={150} className={`type-heading ${s.v73intro}`}>Product designer building calm, consistent software.</R>
      <R d={300} className={s.v73img}><img src={PROJECTS[1].hero} alt="" /></R>
      <R d={450} className={`type-caption ${k.dim} ${s.v73stats}`}><span><b className={k.ink}>11</b> projects</span><span><b className={k.ink}>4</b> companies</span><span><b className={k.ink}>5</b> years</span></R>
    </section>
  )
}

/* 74 · Artem Taradash: a prose statement with a narrow meta column on the right. */
function V74() {
  return (
    <section className={`${k.page} ${s.v74}`}>
      <R as="p" className={`type-caption ${k.ink}`}>{NAME}<br /><span className={k.faint}>LinkedIn, Email</span></R>
      <div className={s.v74body}>
        <R as="h1" d={150} className={`type-heading ${k.m0}`}>I design products the way good tools are made: plainly, carefully, and to be used every day. Research first, then interfaces, then the code that ships them.</R>
        <R d={300} className={s.v74meta}>
          <p className={`type-caption ${k.faint}`}>Clients</p>
          {COMPANIES.map((c) => <p key={c.name} className="type-caption">{c.name}</p>)}
          <p className={`type-caption ${k.faint} ${s.v74now}`}>Now and next</p>
          <p className="type-caption">{NOW}</p>
        </R>
      </div>
    </section>
  )
}

/* 75 · Frédéric Lord: a live clock, a numbered index, images floating loosely. */
function V75() {
  const t = useClock()
  const floats = [[PROJECTS[0].thumb, 's0'], [PROJECTS[2].thumb, 's1'], [IMG.wall, 's2']]
  return (
    <section className={`${k.full} ${s.dark} ${s.v75}`}>
      <R as="p" className={`type-meta ${s.wDim}`}>AAR <span className={k.tab}>{t}</span></R>
      {floats.map(([src, c], i) => <div key={c} className={`${s.v75float} ${s[c]}`}><R d={300 + i * 150}><img src={src} alt="" /></R></div>)}
      <R d={200} className={s.v75index}>
        {PROJECTS.map((p, i) => (
          <p key={p.id} className="type-meta"><span className={s.wDim}>{String(i + 1).padStart(2, '0')}</span><span className={s.wInk}>{p.title}</span><span className={s.wDim}>{p.tags[0]}</span></p>
        ))}
      </R>
    </section>
  )
}

/* 76 · Dan Klammer: a lowercase name, a caps label, a statement far bigger than the name. */
function V76() {
  return (
    <section className={`${k.page} ${s.v76}`}>
      <R as="p" className={`type-heading ${k.m0}`}>simon knudsen</R>
      <R as="p" d={100} className={`${s.cap} ${k.faint}`}>Product designer</R>
      <R as="h1" d={250} className={`${k.huge} ${s.v76title}`}>Obsessed with simple, calm products.</R>
      <div className={s.v76cards}>
        {PROJECTS.slice(0, 3).map((p, i) => <R key={p.id} d={500 + i * 100}><img src={p.thumb} alt="" /></R>)}
      </div>
    </section>
  )
}

/* 77 · David Hoang: a floating pill nav, one tilted artifact, a heading at the fold. */
function V77() {
  return (
    <section className={`${k.full} ${s.v77}`}>
      <R className={`glass ${s.v77pill}`}>Simon Knudsen · Work · About</R>
      <div className={s.v77tilt}><R d={250}><img src={PROJECTS[1].hero} alt="" /></R></div>
      <R as="p" d={600} className={`type-heading ${s.v77fold}`}>Selected work</R>
    </section>
  )
}

/* 78 · Shaun Bent: profile on the left, a dated list on the right. */
function V78() {
  return (
    <section className={`${k.page} ${s.v78}`}>
      <R className={s.v78left}>
        <img src={PORTRAIT} alt="" className={s.v78avatar} />
        <p className={`type-body ${k.ink}`}>{NAME}</p>
        <p className={`type-body ${k.dim}`}>Product designer working on products and design systems. Based in Aarhus.</p>
      </R>
      <R d={200} className={s.v78right}>
        <p className={`type-caption ${k.faint}`}>Experience</p>
        {COMPANIES.map((c) => (
          <div key={c.name} className={s.v78row}><p className="type-body">{c.name}</p><p className={`type-caption ${k.dim}`}>{years(c)} · {c.industry}</p></div>
        ))}
      </R>
    </section>
  )
}

/* 79 · Tobias Ahlin: an almost empty screen, a huge word cropped by the fold. */
function V79() {
  return (
    <section className={`${k.full} ${s.v79}`}>
      <R as="p" className={`type-meta ${k.ink}`}>SK</R>
      <R as="h1" d={300} className={s.v79word}>Work</R>
    </section>
  )
}

/* 80 · Frank Chimero: name and city left, a list with grey type and year labels. */
function V80() {
  const items = [
    ['Lenus coaching platform', 'Product, 2025-now'],
    ['Lenus design system', 'System, 2025-now'],
    ['Beefit coach apps', 'Product, 2024'],
    [PROJECTS[0].title, 'Product, 2023'],
    [PROJECTS[3].title, 'Website, 2021-2023'],
    ['Archive', 'Everything else'],
  ]
  return (
    <section className={`${k.full} ${s.v80}`}>
      <R className={s.v80left}><p>{NAME}</p><p className={s.v80dim}>{CITY}</p></R>
      <R d={200} className={s.v80list}>
        {items.map(([a, b]) => <p key={a}><span>{a}</span><span className={s.v80dim}>{b}</span></p>)}
      </R>
    </section>
  )
}

export const REFS_3 = [
  { name: 'Centred sentence on black', ref: 'Brian Lovin', C: V51 },
  { name: 'Three-column index', ref: 'Paco Coursey', C: V52 },
  { name: 'Hello + columns, bio as a column', ref: 'Rasmus Andersson', C: V53 },
  { name: 'Updated-on stamp, one paragraph', ref: 'Benji Taylor', C: V54 },
  { name: 'Bold company names in text', ref: 'Josh Puckett', C: V55 },
  { name: 'Live status sentence', ref: 'Ryo Lu', C: V56 },
  { name: 'One mark on black', ref: 'Evil Rabbit', C: V57 },
  { name: 'Monospace ledger', ref: 'Anthony Hobday', C: V58 },
  { name: 'Almost nothing', ref: 'Alex Widua', C: V59 },
  { name: 'White name, grey lists', ref: 'Michael Villar', C: V60 },
  { name: 'Bio + year timeline', ref: 'Fabian Schultz', C: V61 },
  { name: 'Narrow column, notes as titles', ref: 'Karri Saarinen', C: V62 },
  { name: 'Spotlit portrait', ref: 'Christophe Tauziet', C: V63 },
  { name: 'One sentence into the first project', ref: 'Karolis Kosas', C: V64 },
  { name: 'Nav on the name line', ref: 'Hayden Bleasel', C: V65 },
  { name: 'Inline logos + hover previews', ref: 'Raphael Salaja', C: V66 },
  { name: 'Sideways timeline', ref: 'Mike Matas', C: V67 },
  { name: 'Crossed-out word', ref: 'Matt Rothenberg', C: V68 },
  { name: 'One interactive object', ref: 'Ludwig Pettersson', C: V69 },
  { name: 'Letter-by-letter promise + image', ref: 'Nick Clement', C: V70 },
  { name: 'Work tiled edge to edge', ref: 'David Fiz', C: V71 },
  { name: 'Big tiles grid', ref: 'Adam Whitcroft', C: V72 },
  { name: 'Intro, project, small counts', ref: 'Jordan Hughes', C: V73 },
  { name: 'Prose + meta column', ref: 'Artem Taradash', C: V74 },
  { name: 'Clock, index, floating images', ref: 'Frédéric Lord', C: V75 },
  { name: 'Statement bigger than the name', ref: 'Dan Klammer', C: V76 },
  { name: 'Pill nav, one tilted artifact', ref: 'David Hoang', C: V77 },
  { name: 'Profile left, list right', ref: 'Shaun Bent', C: V78 },
  { name: 'Huge word cropped by the fold', ref: 'Tobias Ahlin', C: V79 },
  { name: 'List with grey labels', ref: 'Frank Chimero', C: V80 },
  { name: 'Photos inside the statement (Figma 140:5298)', ref: 'your Figma frame, plkv.works', C: FigmaHero },
]
