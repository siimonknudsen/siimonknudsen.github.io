/* eslint-disable react-refresh/only-export-components */
import { allProjects } from '../../../../data/projects'
import { COMPANIES } from '../../companies'
import k from './kit.module.css'

/**
 * Hero Lab kit, round 2 ("from scratch"). Shared material for all 80 variants.
 *
 * COPY: everything in COPY is PLACEHOLDER written for the lab (Simon:
 * "new text... we could always fix the content afterwards"). Only NAME, ROLE,
 * CITY, NOW and the industries are real facts. Nothing here ships.
 *
 * PHOTOS: Unsplash (free licence), hot-linked from images.unsplash.com for the
 * lab only. Before any of these goes live, pick one and self-host it.
 */
const BASE = import.meta.env.BASE_URL

export const NAME = 'Simon Knudsen'
export const ROLE = 'Product designer'
export const CITY = 'Aarhus, Denmark'
export const NOW = 'Designing at Lenus'
export const FIELDS = ['Health tech', 'Retail', 'Adtech']

export const COPY = {
  calm: 'Calm software for complex work.',
  trust: 'I design products people trust.',
  quiet: 'Design that stays out of the way.',
  path: 'From the first question to the last pixel.',
  better: 'Quietly better products.',
  clear: 'Making complicated things feel simple.',
  craft: 'Considered products, carefully built.',
  human: 'Software that feels human.',
  shape: 'I shape digital products, end to end.',
  less: 'Less noise. More product.',
}

const U = (id, w = 2400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`

export const IMG = {
  axel: U('1527576539890-dfa815648363'),
  mirror: U('1542753172-bcd7253a78a1'),
  spiral: U('1605856209274-6a461a2cc494'),
  highrise: U('1608531078362-d1dcb855bc9f'),
  concrete: U('1608093792180-305adefec717'),
  frame: U('1600439797179-585ece158b9e'),
  building: U('1569525987258-6aa03a5e4926'),
  concreteSky: U('1595769557174-77c5002cff45'),
  wall: U('1522123472015-2d9f7ee5608d'),
  geoShadow: U('1521194263619-39ecc5b55c61'),
  windowShadow: U('1529047033375-f402d3da24ca'),
  plantWall: U('1615898431221-a785472bac72'),
  fogMountain: U('1672048687209-ff13ea98b0db'),
  range: U('1693576045723-dced1d0025ad'),
  fogForest: U('1647259829000-c6b05b88379e'),
  cliffs: U('1638698838436-9a62239f4f6a'),
  cloudMountain: U('1623173812324-b627af044ae5'),
  laptop: U('1496181133206-80ce9b88a853'),
  laptopPlant: U('1471897488648-5eae4ac6686b'),
  whiteTable: U('1449247709967-d4461a6a6103'),
  imac: U('1499951360447-b19be8fe80f5'),
  lines: U('1533134755454-9549758f0e06'),
  darkRoom: U('1536675572774-1b66ac2e26e9'),
  wavy: U('1638376776402-9a4b75fe21bb'),
  curved: U('1709625862266-014ef072fd93'),
  waves: U('1517241034903-9a4c3ab12f00'),
  blur: U('1749836851384-24dbcfa77f08'),
  water: U('1623772892441-15ee6fde6f8e'),
  water2: U('1560618105-47f5144e9751'),
  shore: U('1558383220-772ed8db3048'),
  wave: U('1518156677180-95a2893f3e9f'),
  hallway: U('1650233323933-53e20427e277'),
  living: U('1772797583328-f83bc3f94f80'),
}

export const PROJECTS = allProjects.map((p) => ({
  ...p,
  hero: `${BASE}projects/${p.id}/images/hero.webp`,
  thumb: `${BASE}projects/${p.id}/images/thumb.webp`,
}))

// Simon's own photos (the About page gallery).
const lifeModules = import.meta.glob('../../../../assets/about-images/*.webp', { eager: true, import: 'default' })
export const LIFE = Object.keys(lifeModules).sort().map((key) => lifeModules[key])

export const PORTRAIT = `${BASE}simon.jpg`
export { COMPANIES }

/** Rise-and-unblur entrance, pure CSS (no Motion), `d` = delay in ms. */
// eslint-disable-next-line no-unused-vars -- Tag is rendered as JSX
export function R({ as: Tag = 'div', d = 0, className = '', style, children, ...rest }) {
  return (
    <Tag className={`${k.r} ${className}`} style={{ ...style, '--d': `${d}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/** A full-cover photo layer. `tone`: 'none' | 'dark' | 'light' | 'bottom'. */
export function Photo({ src, tone = 'dark', className = '', pos = 'center', zoom = false }) {
  return (
    <div className={`${k.photo} ${k[`tone_${tone}`] || ''} ${zoom ? k.zoom : ''} ${className}`} aria-hidden="true">
      <img src={src} alt="" style={{ objectPosition: pos }} />
    </div>
  )
}

/** Company logos in a row, optically balanced by each logo's logoScale. */
export function LogoRow({ className = '', h = 18 }) {
  return (
    <div className={`${k.logoRow} ${className}`} style={{ '--logo-h': `${h}px` }}>
      {COMPANIES.map((c) => (
        <span key={c.name} className={k.logo} style={{ '--s': c.logoScale }} title={c.name}>
          <c.Logo />
        </span>
      ))}
    </div>
  )
}

export function InlineLogo({ c }) {
  return (
    <span className={k.inlineLogo} style={{ '--s': c.logoScale }} role="img" aria-label={c.name}>
      <c.Logo />
    </span>
  )
}

export { k }
