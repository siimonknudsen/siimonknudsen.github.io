/* eslint-disable react-refresh/only-export-components */
import { R, k, NAME, ROLE, CITY, NOW, PROJECTS, PORTRAIT, COMPANIES } from './kit'
import { TESTIMONIALS } from '../../../../data/testimonials'
import ProjectCard from '../../../projects/ProjectCard'
import { allProjects } from '../../../../data/projects'
import hs from '../../../../pages/Home.module.css'
import FigmaHero from '../InlineHero'
import s from './homes.module.css'

/**
 * Home Lab: six complete home pages, one per hero Simon picked (2, 3, 4, 7, 8,
 * 15). Real content (projects, companies, testimonials); headlines and the
 * closing line are PLACEHOLDERS. Photos: warm, real-world Unsplash shots
 * (hot-linked for the lab; self-host before shipping). Each project image is
 * staged on one of these photos so the work reads as "in the world".
 */

const U = (id, w = 2400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`
export const WARM = {
  deskTop: U('1499750310107-5fef28a66643'),
  deskDark: U('1734208682292-df2643d0c8d9'),
  lamp: U('1587902673915-631e5ba4488f'),
  devices: U('1763991345257-a1f4313be3dc'),
  airy: U('1625985353040-95ccf0790345'),
  homeOffice: U('1786953835499-38fff70c86ff'),
  woodTop: U('1787472742120-4977f886aa2a'),
  hand: U('1560305527-51dc8ad5a8f8'),
  handPhone: U('1510557880182-3d4d3cba35a5'),
  phoneWhite: U('1510190365071-cce221f4b880'),
  studio: U('1768471125958-78556538fadc'),
  studio2: U('1768471126072-ef7efb2d4939'),
  night: U('1589183440456-34d255090e7b'),
  sunWall: U('1583329550487-0fa300a4cd1a'),
  doorway: U('1746343365514-0c20c00a4318'),
  skylight: U('1757213576539-3c1b5da81d5b'),
  palm: U('1777434733217-3030fda53988'),
  window: U('1698047576974-6a94f0a018b8'),
}
// Device-free scenes behind the floating screens: a screen floating in front of
// a laptop in the photo reads as a fake collage, light on a wall doesn't.
const BACKDROPS = [WARM.sunWall, WARM.palm, WARM.studio, WARM.skylight, WARM.doorway, WARM.studio2]

const CLOSE = 'Have a product that should feel calmer? Let’s talk.' // placeholder
const EMAIL = 'simonoverlund@hotmail.com'

/** The live site's project section, unchanged (Simon: "the original way"). */
function OriginalProjects() {
  return (
    <section id="projects" className={hs.section}>
      <div className={hs.container}>
        <h2 className={hs.sectionHeading}>Projects</h2>
        <div className={hs.projects}>
          {allProjects.map((p) => (
            <ProjectCard key={p.id} id={p.id} title={p.title} description={p.description} tags={p.tags} noMedia={p.noMedia} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** A project screen staged on a warm photograph. */
function Plate({ p, i = 0, className = '', ratio = '4 / 3', bg }) {
  return (
    <div className={`${s.plate} ${className}`} style={{ aspectRatio: ratio }}>
      <img className={s.plateBg} src={bg || BACKDROPS[i % BACKDROPS.length]} alt="" loading="lazy" />
      <img className={s.plateShot} src={p.hero} alt={p.title} loading="lazy" />
    </div>
  )
}

function Logos({ className = '', h = 18 }) {
  return (
    <div className={`${k.logoRow} ${className}`} style={{ '--logo-h': `${h}px` }}>
      {COMPANIES.map((c) => <span key={c.name} className={k.logo} style={{ '--s': c.logoScale }} title={c.name}><c.Logo /></span>)}
    </div>
  )
}

function Quote({ t, className = '', full = false }) {
  return (
    <figure className={`${s.quote} ${className}`}>
      <blockquote>{full ? t.text.map((x) => <p key={x.slice(0, 20)}>{x}</p>) : <p>{t.text[0]}</p>}</blockquote>
      <figcaption><span className={s.ink}>{t.recommender}</span><br /><span className={s.dim}>{t.title}, {t.company}</span></figcaption>
    </figure>
  )
}

/* ─────────────── 2 · after ElevenLabs ─────────────── */
function Home2() {
  return (
    <div className={s.h2}>
      <section className={s.wrap}>
        <div className={s.h2top}>
          <R as="h1" className={`type-title ${s.m0}`}>I design products people trust.</R>
          <R as="p" d={200} className={`type-body ${s.dim} ${s.m0}`}>{ROLE} with five years across health tech, retail and adtech. {NOW}, from research to shipped code.</R>
        </div>
        <R d={400} className={s.h2panel}><Plate p={PROJECTS[0]} bg={WARM.deskTop} ratio="16 / 7" /></R>
        <div className={s.h2logos}><span className={`type-caption ${s.faint}`}>Worked at</span><Logos /></div>
      </section>

      <OriginalProjects />

      <section className={s.wrap}>
        <h2 className={`type-title ${s.h2title}`}>Kind words</h2>
        <div className={s.h2quotes}>{TESTIMONIALS.map((t) => <Quote key={t.recommender} t={t} className={s.h2quote} />)}</div>
      </section>

      <section className={`${s.wrap} ${s.h2close}`}>
        <h2 className={`type-title ${s.m0}`}>{CLOSE}</h2>
        <a className={`type-body ${s.link}`} href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </section>
    </div>
  )
}

/* ─────────────── 3 · after Seed ─────────────── */
function Home3() {
  return (
    <div className={s.h3}>
      <section className={`${k.full} ${s.h3hero}`}>
        <div className={s.h3bg}><img src={WARM.lamp} alt="" /></div>
        <div className={s.h3heroText}>
          <R as="p" className={`type-meta ${s.mDim}`}>{NAME} · {ROLE}</R>
          <R as="h1" d={200} className={`${k.big} ${s.mInk}`}>Software that feels human.</R>
        </div>
      </section>

      <section className={`${s.wrap} ${s.h3intro}`}>
        <R as="p" className={`type-heading ${s.m0}`}>I take products from user research to shipped front-end code, and build the design systems that keep them consistent.</R>
        <div className={`${s.h3logoPanel}`}><Logos h={20} /></div>
      </section>

      <OriginalProjects />

      <section className={`${s.wrap} ${s.h3quotes}`}>
        {TESTIMONIALS.map((t) => (
          <figure key={t.recommender} className={s.h3quote}>
            <blockquote className={`type-heading ${s.m0}`}>“{t.text[0]}”</blockquote>
            <figcaption className={`type-caption ${s.dim}`}>{t.recommender}, {t.title} at {t.company}</figcaption>
          </figure>
        ))}
      </section>

      <section className={`${k.full} ${s.h3close}`}>
        <div className={s.h3bg}><img src={WARM.studio2} alt="" /></div>
        <div className={s.h3heroText}>
          <h2 className={`${k.big} ${s.mInk}`}>{CLOSE}</h2>
          <a className={`type-body ${s.mInk} ${s.link}`} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </section>
    </div>
  )
}

/* ─────────────── 4 · after Volander (two sizes: 48 and 16) ─────────────── */
function Home4() {
  return (
    <div className={s.h4}>
      <section>
        <R as="h1" className={`type-title ${s.m0} ${s.h4title}`}>{ROLE} working across health tech, retail and adtech. Research, interfaces, systems and the code that ships them.</R>
      </section>

      <OriginalProjects />

      <section className={s.h4info}>
        <p className={`type-title ${s.m0} ${s.h4quote}`}>“{TESTIMONIALS[0].text[2]}”</p>
        <p className={`type-body ${s.dim}`}>{TESTIMONIALS[0].recommender}, {TESTIMONIALS[0].title} at {TESTIMONIALS[0].company}</p>
      </section>

      <section className={s.h4ledger}>
        {[
          ['Now', `${NOW}`],
          ['Before', 'Beefit, Zliide, Adtraction'],
          ['Based in', CITY],
          ['Contact', EMAIL],
        ].map(([a, b]) => (
          <div key={a} className={s.h4row}><span className={`type-body ${s.faint}`}>{a}</span><span className="type-body">{b}</span></div>
        ))}
      </section>
    </div>
  )
}

/* ─────────────── 7 · after Søren Schrøder (40 / 16 / 14) ─────────────── */
function Home7() {
  return (
    <div className={s.h7}>
      <section className={s.wrap}>
        <div className={s.h7head}>
          <R as="h1" className={s.h7big}>Making complicated things feel simple.</R>
          <R as="ul" d={150} className={`type-body ${s.dim} ${s.h7list}`}><li>Health tech</li><li>Retail</li><li>Adtech</li></R>
        </div>
      </section>

      <OriginalProjects />

      <section className={s.wrap}>
        <p className={s.h7big}>Worked at</p>
        <div className={s.h7companies}>
          {COMPANIES.map((c) => (
            <div key={c.name} className={s.h7company}>
              <span className={k.logo} style={{ '--s': c.logoScale, '--logo-h': '20px' }}><c.Logo /></span>
              <p className="type-caption">{c.industry}</p>
              <p className={`type-caption ${s.faint}`}>{c.period.replace(' — ', '-')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.wrap}>
        <div className={s.h7quotes}>{TESTIMONIALS.map((t) => <Quote key={t.recommender} t={t} className="type-caption" />)}</div>
      </section>

      <section className={s.wrap}>
        <p className={s.h7big}>{CLOSE}</p>
        <a className={`type-body ${s.link}`} href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </section>
    </div>
  )
}

/* ─────────────── 8 · after Rehtrew ─────────────── */
function Home8() {
  return (
    <div className={s.h8}>
      <section className={s.wrap}>
        <R as="h1" className={`type-title ${s.m0}`}><span className={s.faint}>Design engineering</span><br />for products that have to work</R>
        <div className={s.h8cols}>
          <R d={250}><p className="type-caption">What I do</p><p className={`type-caption ${s.dim}`}>Research, interfaces, design systems and the front-end code that ships them.</p></R>
          <R d={350}><p className="type-caption">Currently</p><p className={`type-caption ${s.dim}`}>{NOW}, in Aarhus.</p></R>
        </div>
        <R d={500} className={s.h8photo}><img src={WARM.studio} alt="" /></R>
      </section>

      <OriginalProjects />

      <section className={s.wrap}>
        <div className={s.h8quotes}>{TESTIMONIALS.slice(0, 2).map((t) => <Quote key={t.recommender} t={t} className="type-body" full />)}</div>
      </section>

      <section className={s.h8cta}>
        <div className={s.wrap}>
          <h2 className={`type-title ${s.m0} ${s.h8ctaTitle}`}>{CLOSE}</h2>
          <a className={`type-body ${s.h8ctaLink}`} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </section>
    </div>
  )
}

/* ─────────────── 15 · after Mouthwash Studio ─────────────── */
function Home15() {
  return (
    <div className={s.h15}>
      <section className={s.wrap}>
        <R className={s.h15plate}><img src={WARM.window} alt="" /></R>
        <R as="h1" d={300} className={`type-title ${s.h15title}`}>Simon Knudsen is a product designer making calm, considered software for teams who care how it feels.</R>
        <R d={500}><Logos className={s.h15logos} h={16} /></R>
      </section>

      <OriginalProjects />

      <section className={s.wrap}>
        {TESTIMONIALS.map((t) => (
          <figure key={t.recommender} className={s.h15quote}>
            <blockquote className={`type-heading ${s.m0}`}>{t.text[0]}</blockquote>
            <figcaption className={`type-caption ${s.dim}`}>{t.recommender} · {t.title}, {t.company}</figcaption>
          </figure>
        ))}
      </section>

      <section className={s.wrap}>
        <div className={s.h15close}>
          <img src={PORTRAIT} alt="" className={s.h15avatar} />
          <h2 className={`type-title ${s.m0}`}>{CLOSE}</h2>
          <a className={`type-body ${s.link}`} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </section>
    </div>
  )
}

/* ─────────────── Figma 140:5298 · images inside the statement ─────────────── */
function HomeFigma() {
  return (
    <div className={s.h2}>
      <FigmaHero />
      <OriginalProjects />
    </div>
  )
}

export const HOMES = [
  { n: 'figma', name: 'Figma hero: photos inside the statement', ref: 'Figma 140:5298, plkv.works', C: HomeFigma },
  { n: 2, name: 'Split statement, staged work panels', ref: 'ElevenLabs', C: Home2 },
  { n: 3, name: 'Warm photo, glass labels', ref: 'Seed', C: Home3 },
  { n: 4, name: 'Two sizes, edge-to-edge work', ref: 'Volander', C: Home4 },
  { n: 7, name: 'Three sizes, square tiles', ref: 'Søren Schrøder', C: Home7 },
  { n: 8, name: 'Statement, columns, work rows', ref: 'Rehtrew', C: Home8 },
  { n: 15, name: 'Image plate, statement per project', ref: 'Mouthwash Studio', C: Home15 },
]
