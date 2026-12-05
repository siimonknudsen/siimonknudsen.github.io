import { useState, useCallback, useRef, useEffect } from 'react'
import ScrollAnimation from '../components/animations/ScrollAnimation'
import useSpotlight from '../hooks/useSpotlight'
import Button from '../components/buttons/Button'
import Media from '../components/Media'
import ProjectCard from '../components/projects/ProjectCard'
import Badge from '../components/Badge'
import Input from '../components/forms/Input'
import { Reveal, Stagger, useReducedMotion } from '../components/motion'
import TestimonialCard from '../components/cards/TestimonialCard'
import TestimonialSpotlight from '../components/home/TestimonialSpotlight'
import { TESTIMONIALS } from '../data/testimonials'
import SkillCard from '../components/cards/SkillCard'
import ProcessTimeline from '../components/about/ProcessTimeline'
import { StatCard, StatGrid, Sparkline, TrendChart } from '../components/charts'
import Avatar from '../components/Avatar'
import Atmosphere from '../components/home/hero/Atmosphere'
import Location from '../components/Location'
import ThemeToggle from '../components/ThemeToggle'
import { useTheme } from '../contexts/ThemeContext'
import progress from '../components/projects/SectionProgress.module.css'
import styles from './StyleGuide.module.css'

/* ── Data ───────────────────────────────────────────────────────── */

const SAMPLE = 'Human-centered by design'

// Semantic type styles (the canonical roles). Each bundles size + line-height +
// weight + tracking. The roles Figma defines carry its exact px leading; the
// ones marked "code" have no Figma variable yet.
const typeScale = [
  { label: 'type-display', cls: 'type-display', size: 'fluid / 0.95 (67px at 1440) · opsz 32', weight: '400 (Display)', track: '−4% · reserved, not in use' },
  { label: 'type-title', cls: 'type-title', size: '48 / 48 (32 on phones) · opsz 32', weight: '400 (Display)', track: '−3.5% · section titles' },
  { label: 'type-heading', cls: 'type-heading', size: '32 / 35.2 · opsz 32', weight: '400 (Display)', track: '−2.5%' },
  { label: 'type-lead', cls: 'type-lead', size: '24 / 33.6 · opsz 24', weight: '400', track: '−2.2% · lead text under a page title, max 2/3 page width' },
  { label: 'type-body-lg', cls: 'type-body-lg', size: '18 / 25.2 · opsz 18', weight: '400', track: '−2%' },
  { label: 'type-body-lg-strong', cls: 'type-body-lg-strong', size: '18 / 25.2 · opsz 18', weight: '500 (bold)', track: '−2%' },
  { label: 'type-body', cls: 'type-body', size: '16 / 22.4 · opsz 14', weight: '400', track: '−2%' },
  { label: 'type-body-strong', cls: 'type-body-strong', size: '16 / 22.4 · opsz 14', weight: '500 (bold)', track: '−2%' },
  { label: 'type-body-sm', cls: 'type-body-sm', size: '14 / 19.6 · opsz 14', weight: '400', track: '−1.6%' },
  { label: 'type-body-sm-strong', cls: 'type-body-sm-strong', size: '14 / 19.6 · opsz 14', weight: '500 (bold)', track: '−1.6%' },
  { label: 'type-meta', cls: 'type-meta', size: '12 / 16.8 · opsz 14', weight: '400', track: '−0.3% · small places: meta, labels' },
  { label: 'type-meta-strong', cls: 'type-meta-strong', size: '12 / 16.8 · opsz 14', weight: '500 (bold)', track: '−0.3%' },
  { label: 'type-ui-14', cls: 'type-ui-14', size: '14 / 14 · opsz 14', weight: '400', track: '−1.6% · controls' },
  { label: 'type-ui-14-strong', cls: 'type-ui-14-strong', size: '14 / 14 · opsz 14', weight: '500 (bold)', track: '−1.6% · controls' },
  { label: 'type-overline', cls: 'type-overline', size: '14 / 14 · opsz 14', weight: '400', track: '+7% · uppercase' },
]

const surfaces = [
  { title: 'Surface · Primary', token: '--surface-color-primary', light: '#FFFFFF', dark: '#000000', cls: 'bg-surface-color-primary' },
  { title: 'Surface · Secondary', token: '--surface-color-secondary', light: '#F5F5F5', dark: '#1A1A1A', cls: 'bg-surface-color-secondary' },
  { title: 'Surface · Tertiary', token: '--surface-color-tertiary', light: '#E5E5E5', dark: '#2D2D2D', cls: 'bg-surface-color-tertiary' },
]

// Greys are the ink at lower opacity; the hex shown is that opacity over the
// card surface, so the contrast pill measures what you actually see.
const texts = [
  { title: 'Text · Primary', token: '--text-color-primary', light: '#000000', dark: '#FFFFFF', cls: 'text-color-primary' },
  { title: 'Text · Secondary · ink 72% in both modes', token: '--text-color-secondary', light: '#454545', dark: '#BFBFBF', cls: 'text-color-secondary' },
  { title: 'Text · Tertiary · ink 56% light / 48% dark', token: '--text-color-tertiary', light: '#6C6C6C', dark: '#868686', cls: 'text-color-tertiary' },
  { title: 'Text · Quaternary · ink 40% light / 32% dark', token: '--text-color-quaternary', light: '#939393', dark: '#616161', cls: 'text-color-quaternary' },
]

const borders = [
  { title: 'Border · On Primary', token: '--border-color-on-primary', light: '#E5E5E5', dark: '#1E1E1E', cls: 'border-color-on-primary' },
  { title: 'Border · Primary', token: '--border-color-primary', light: '#E5E5E5', dark: '#1E1E1E', cls: 'border-color-primary' },
  { title: 'Border · Secondary', token: '--border-color-secondary', light: '#D4D4D4', dark: '#404040', cls: 'border-color-secondary' },
]

// Primitive neutral ramp (theme-independent palette the semantics reference)
const neutrals = [
  ['0', '#FFFFFF'], ['50', '#FAFAFA'], ['100', '#F5F5F5'], ['200', '#E5E5E5'],
  ['300', '#D4D4D4'], ['400', '#A3A3A3'], ['500', '#737373'], ['600', '#525252'],
  ['700', '#404040'], ['800', '#2D2D2D'], ['850', '#1E1E1E'], ['900', '#1A1A1A'],
  ['1000', '#000000'],
]

// Full character set (Inter)
const GLYPHS = [
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  ...'abcdefghijklmnopqrstuvwxyz',
  ...'0123456789',
  ...'&@#$%€£*+=/().,:;!?·—…',
]

// Tailwind step → px (the curated spacing scale)
const spacingScale = [
  { name: '0', px: 0 },
  { name: '0.5', px: 2 },
  { name: '1', px: 4 },
  { name: '1.5', px: 6 },
  { name: '2', px: 8 },
  { name: '3', px: 12 },
  { name: '4', px: 16 },
  { name: '5', px: 20 },
  { name: '6', px: 24 },
  { name: '7', px: 28 },
  { name: '8', px: 32 },
  { name: '9', px: 36 },
  { name: '10', px: 40 },
  { name: '12', px: 48 },
  { name: '14', px: 56 },
  { name: '16', px: 64 },
  { name: '20', px: 80 },
  { name: '32', px: 128 },
  { name: '40', px: 160 },
  { name: '41', px: 164 },
  { name: '50', px: 200 },
]

const durations = [
  { name: 'duration-instant', ms: '100ms' },
  { name: 'duration-fast', ms: '150ms' },
  { name: 'duration-quick', ms: '200ms' },
  { name: 'duration-base', ms: '300ms' },
  { name: 'duration-slow', ms: '450ms' },
  { name: 'duration-slower', ms: '600ms' },
]

const easings = [
  { name: 'ease-standard', curve: '0.2, 0, 0, 1' },
  { name: 'ease-decelerate', curve: '0.16, 1, 0.3, 1' },
  { name: 'ease-accelerate', curve: '0.3, 0, 1, 1' },
  { name: 'ease-emphasized', curve: '0.05, 0.7, 0.1, 1' },
  { name: 'ease-fade-out', curve: '0, 0, 0.5, 1' },
  { name: 'ease-spring', curve: '0.34, 1.56, 0.64, 1' },
]

// The honest radius scale — sm/md are the only real card radii; lg/xl/2xl all CLAMP to 8 (the 2026 tight cap).
const radiusScale = [
  { name: '--radius-sm', val: '4px', css: '4px' },
  { name: '--radius-md', val: '8px', css: '8px' },
  { name: '--radius-pill', val: 'full', css: '9999px' },
]

// Transparent alpha ramps (light = white α, dark = black α)
const transparentSteps = ['2', '4', '8', '12', '16', '24', '32', '40', '48', '56', '60', '64', '72', '80']

// Status primitive ramps (50→950) — feed the success/warning/error/info roles.
const statusSteps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']
const statusRamps = [
  { key: 'green', label: 'Success · green ramp', hexes: ['#ECFDF5', '#D1FAE5', '#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669', '#047857', '#065F46', '#064E3B', '#022C22'] },
  { key: 'amber', label: 'Warning · amber ramp', hexes: ['#FFFBEB', '#FEF3C7', '#FDE68A', '#FCD34D', '#FBBF24', '#F59E0B', '#D97706', '#B45309', '#92400E', '#78350F', '#451A03'] },
  { key: 'red', label: 'Error · red ramp', hexes: ['#FEF2F2', '#FEE2E2', '#FECACA', '#FCA5A5', '#F87171', '#EF4444', '#DC2626', '#B91C1C', '#991B1B', '#7F1D1D', '#450A0A'] },
  { key: 'blue', label: 'Info · blue ramp', hexes: ['#EFF6FF', '#DBEAFE', '#BFDBFE', '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF', '#1E3A8A', '#172554'] },
]

// Feedback / status colours (theme-aware semantics)
const feedback = [
  { title: 'Success', token: '--feedback-success', text: 'text-success', soft: 'bg-success-soft', border: 'border-success', light: '#059669', dark: '#34D399' },
  { title: 'Warning', token: '--feedback-warning', text: 'text-warning', soft: 'bg-warning-soft', border: 'border-warning', light: '#D97706', dark: '#FBBF24' },
  { title: 'Error', token: '--feedback-error', text: 'text-error', soft: 'bg-error-soft', border: 'border-error', light: '#DC2626', dark: '#F87171' },
  { title: 'Info', token: '--feedback-info', text: 'text-info', soft: 'bg-info-soft', border: 'border-info', light: '#2563EB', dark: '#60A5FA' },
  { title: 'Action', token: '--action', text: 'text-action', soft: 'bg-action-soft', border: 'border-action', light: '#4F46E5', dark: '#6366F1' },
]

// The eight owned motion presets (the .fx-* / page-enter layer in index.css).
// kind drives how each specimen replays: 'reveal' toggles .is-visible on Play,
// 'stagger' replays staggered children, 'enter' re-runs its keyframe via key,
// 'interactive' responds to pointer / focus and is always live.
const fxPresets = [
  { name: '.fx-reveal', desc: 'Fade in', kind: 'reveal', cls: 'fx-reveal' },
  { name: '.fx-reveal + .fx-fade-up', desc: 'Fade + rise', kind: 'reveal', cls: 'fx-reveal fx-fade-up' },
  { name: '.fx-reveal + .fx-scale-in', desc: 'Scale in', kind: 'reveal', cls: 'fx-reveal fx-scale-in' },
  { name: '.fx-stagger', desc: 'Stagger children', kind: 'stagger' },
  { name: '.fx-reveal (observer)', desc: 'Scroll reveal', kind: 'reveal', cls: 'fx-reveal fx-fade-up' },
  { name: '.fx-hover-lift', desc: 'Hover lift', kind: 'interactive', cls: 'fx-hover-lift' },
  { name: '.fx-press', desc: 'Press scale', kind: 'interactive', cls: 'fx-press' },
  { name: '.page-enter', desc: 'Page transition', kind: 'enter', cls: 'page-enter' },
]

// Elevation / shadow scale (theme-aware)
const elevation = [
  { name: 'shadow-xs', token: '--shadow-xs' },
  { name: 'shadow-sm', token: '--shadow-sm' },
  { name: 'shadow-md', token: '--shadow-md' },
  { name: 'shadow-lg', token: '--shadow-lg' },
  { name: 'shadow-xl', token: '--shadow-xl' },
]

// Resolved values per theme (mirror the semantic tokens — surfaces/texts/brand
// above) so the Light ⇄ Dark preview can render BOTH themes at once on a page
// that's only ever in one. The dark tokens live on `html.dark`, so a nested
// subtree can't flip them — these constants are the honest stand-in.
const THEME_VALUES = {
  light: { surface: '#FFFFFF', surface2: '#F5F5F5', textP: '#000000', textS: '#313131', accent: '#000000', onAccent: '#FFFFFF' },
  dark: { surface: '#000000', surface2: '#1A1A1A', textP: '#FFFFFF', textS: '#D1D1D1', accent: '#FFFFFF', onAccent: '#000000' },
}

// WCAG contrast — computed, never guessed (rule #8). sRGB relative luminance →
// ratio → AA/AAA label. Used for the contrast pills on colour + text swatches.
function relLuminance(hex) {
  const h = hex.replace('#', '')
  const f = h.length === 3 ? h.split('').map((x) => x + x).join('') : h
  const ch = [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) / 255)
  const lin = ch.map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
}
function contrastRatio(a, b) {
  const L1 = relLuminance(a), L2 = relLuminance(b)
  return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05)
}
// `large` relaxes to the 3:1 threshold (large text / UI components / graphics).
function wcagLabel(ratio, large = false) {
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (ratio >= 3) return large ? 'AA' : 'AA Large'
  return 'Low'
}

/* ── Building blocks ────────────────────────────────────────────── */

function Overline({ children }) {
  return (
    <p className={`font-mono text-color-tertiary ${styles.overline}`}>{children}</p>
  )
}

function SectionHeading({ id, overline, title, children }) {
  return (
    <div id={id} className={styles.sectionHeading}>
      <Overline>{overline}</Overline>
      <h2 className={`text-color-primary ${styles.sectionTitle}`}>{title}</h2>
      {children && <p className={`text-color-tertiary ${styles.sectionLead}`}>{children}</p>}
    </div>
  )
}

function MonoMeta({ children, className = '' }) {
  return <span className={`font-mono text-color-tertiary ${styles.monoMeta} ${className}`}>{children}</span>
}

/* A simple inline icon for the icon-only / icon-pair button demos. Inherits
   currentColor + sizes to 1em so it tracks the button's text colour and size. */
function ArrowIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/* Plots a cubic-bezier easing as its actual CURVE (time → progress), so the
   shape is *shown*, not just printed as numbers — and it reads even when motion
   is paused (preview / reduced-motion). x = time 0→1, y = progress 0→1 (SVG y
   is inverted). Overshoot curves (y outside 0–1) are allowed to bow past the
   box via overflow:visible. */
function EasingCurve({ curve, size = 40 }) {
  const [x1, y1, x2, y2] = String(curve).split(',').map((n) => parseFloat(n))
  const S = size
  const path = `M 0 ${S} C ${x1 * S} ${S - y1 * S} ${x2 * S} ${S - y2 * S} ${S} 0`
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      className={styles.easingCurve}
    >
      {/* baseline + start axis (faint) */}
      <line x1="0" y1={S} x2={S} y2={S} className={styles.easingAxis} />
      <line x1="0" y1="0" x2="0" y2={S} className={styles.easingAxis} />
      {/* diagonal "linear" reference + the actual curve */}
      <line x1="0" y1={S} x2={S} y2="0" className={styles.easingRef} />
      <path d={path} fill="none" className={styles.easingPath} />
    </svg>
  )
}

/* Where each spacing step earns its keep — a usage hint shown beside the value,
   so the scale reads as a system of roles, not just numbers. */
const SPACING_USE = {
  4: 'hairline gaps',
  8: 'tight stacks',
  12: 'control padding',
  16: 'default gap',
  24: 'card padding',
  32: 'field spacing',
  48: 'below the nav',
  64: 'between groups',
  128: 'large blocks',
  160: 'legacy section rhythm',
  164: 'unused',
  200: 'between sections · page end',
}

/* A labeled anatomy diagram — the component shown large with small numbered accent
   markers at each part and an ordered legend beside it. The clearest "documented,
   not just shown" signal (the Carbon / Spectrum device). Markers are placed by %,
   and the legend carries the real spec, so it reads even if a dot is approximate.
   `vertical` lays the legend under a narrower stage (for stacked components). */
function Anatomy({ stage, parts, vertical = false }) {
  return (
    <div className={`${styles.anatomy} ${vertical ? styles.anatomyVertical : ''}`}>
      <div className={`glass-panel ${styles.anatomyStage}`}>
        <div className={styles.anatomySpecimen}>
          {stage}
          {parts.map((p) => (
            <span
              key={p.n}
              aria-hidden="true"
              className={`font-mono ${styles.anatomyDot}`}
              style={{ top: p.top, left: p.left }}
            >
              {p.n}
            </span>
          ))}
        </div>
      </div>
      <ol className={styles.anatomyLegend}>
        {parts.map((p) => (
          <li key={p.n} className={styles.anatomyLegendItem}>
            <span className={`font-mono ${styles.anatomyLegendNum}`}>{p.n}</span>
            <span className={styles.anatomyLegendText}>
              <span className={`text-color-primary ${styles.anatomyLegendName}`}>{p.label}</span>
              <span className={`text-color-tertiary ${styles.anatomyLegendDesc}`}>{p.desc}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Tile({ label, children, className = '' }) {
  const onMouseMove = useSpotlight()
  return (
    <div onMouseMove={onMouseMove} className={`glass-panel group ${styles.tile} ${className}`}>
      <span aria-hidden="true" className="fx-spotlight" />
      <span className={`font-mono text-color-tertiary ${styles.tileLabel}`}>{label}</span>
      <div className={styles.tileBody}>{children}</div>
    </div>
  )
}

/* A glass panel carrying the signature cursor spotlight — used in the Patterns
   section to show the composed material + interaction (not a static chip). */
function SpotlightCard({ children }) {
  const onMouseMove = useSpotlight()
  return (
    <div onMouseMove={onMouseMove} className={`glass-panel group ${styles.patternCard}`}>
      <span aria-hidden="true" className="fx-spotlight" />
      <div className={styles.patternCardInner}>{children}</div>
    </div>
  )
}

function ColorLabel({ title, token, light, dark }) {
  return (
    <div className={styles.colorLabel}>
      <span className={`text-color-primary ${styles.colorTitle}`}>{title}</span>
      <MonoMeta>{token}</MonoMeta>
      <MonoMeta className="text-color-tertiary">L {light} · D {dark}</MonoMeta>
    </div>
  )
}

/* A computed WCAG contrast pill — ratio + AA/AAA, derived from the two hexes
   (rule #8: shown, never guessed). `large` uses the 3:1 large-text/UI threshold. */
function ContrastPill({ fg, bg, large = false }) {
  const ratio = contrastRatio(fg, bg)
  const label = wcagLabel(ratio, large)
  const pass = label !== 'Low'
  return (
    <span
      className={`font-mono ${styles.contrastPill} ${pass ? styles.contrastPass : styles.contrastLow}`}
      title={`${ratio.toFixed(2)}:1 contrast`}
    >
      {ratio.toFixed(2)}:1 · {label}
    </span>
  )
}

/* Light ⇄ Dark, side by side — the same mini-composition rendered from each
   theme's resolved values, so the semantic inversion is *shown* as a feature
   (the system survives both modes). Inline values mirror the tokens. */
function ThemePreview({ name, t }) {
  return (
    <div className={styles.themeHalf} style={{ background: t.surface }}>
      <div className={styles.themeHalfHead}>
        <span className="font-mono" style={{ color: t.textS }}>{name}</span>
        <ContrastPill fg={t.textS} bg={t.surface2} />
      </div>
      <div className={styles.themeCard} style={{ background: t.surface2 }}>
        <span className={styles.themeCardTitle} style={{ color: t.textP }}>Human-centered by design</span>
        <span className={styles.themeCardBody} style={{ color: t.textS }}>
          One role, two values — a component references the role, never a raw colour.
        </span>
        <div className={styles.themeCardRow}>
          <span className={styles.themeCardBtn} style={{ background: t.accent, color: t.onAccent }}>Get started</span>
          <span className={styles.themeCardChip} style={{ background: t.surface, color: t.textS }}>Tag</span>
        </div>
      </div>
    </div>
  )
}

/* ── Copy-to-clipboard hook ─────────────────────────────────────── */

function useCopy() {
  const [copied, setCopied] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback((value, key) => {
    if (!navigator.clipboard) return
    navigator.clipboard.writeText(value).then(() => {
      setCopied(key)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(null), 1200)
    }).catch(() => {})
  }, [])

  return { copied, copy }
}

/* ── Active-section tracking for the sticky TOC ─────────────────── */
// IntersectionObserver flips the active id when a section heading reaches the
// top third of the viewport. rootMargin: ignore the bottom ~65% so a section
// only counts as "active" once its heading has climbed near the top.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observed = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!observed.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost intersecting heading.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 }
    )

    observed.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}

// A swatch that copies a token/hex to the clipboard on click.
function CopySwatch({ value, copyKey, copied, onCopy, className = '', faceClassName = '', style, swatchStyle, children }) {
  const isCopied = copied === copyKey
  return (
    <button
      type="button"
      onClick={() => onCopy(value, copyKey)}
      title={`Copy ${value}`}
      aria-label={`Copy ${value} to clipboard`}
      className={`focus-ring ${styles.copySwatch} ${className}`}
      style={style}
    >
      <span className={`${styles.copySwatchFace} ${faceClassName}`} style={swatchStyle}>
        {children}
        <span
          aria-hidden={!isCopied}
          className={`font-mono ${styles.copyBadge} ${isCopied ? styles.copyBadgeOn : ''}`}
        >
          Copied
        </span>
      </span>
    </button>
  )
}

/* A documented component entry — the repeatable unit of the library, following
   the per-component doc pattern shared by Polaris / Material / Geist: lead with
   the component NAME + a one-line present-tense PURPOSE, show the live thing
   STAGED (labeled examples on tonal/glass canvases — never a hard box), then a
   few terse, imperative GUIDELINES (optional; only where they add real signal).
   Each is an anchored <section> so the sticky index can track it. */
function ComponentSection({ id, name, purpose, guidelines, children }) {
  return (
    <section id={id} className={styles.componentSection}>
      <ScrollAnimation>
        <div className={styles.componentHead}>
          <h3 className={`text-color-primary ${styles.componentName}`}>{name}</h3>
          <p className={`text-color-tertiary ${styles.componentPurpose}`}>{purpose}</p>
        </div>
      </ScrollAnimation>
      <ScrollAnimation>
        <div className={styles.componentDemo}>{children}</div>
      </ScrollAnimation>
      {guidelines && guidelines.length > 0 && (
        <ScrollAnimation>
          <div className={styles.guidelines}>
            <p className={`font-mono text-color-tertiary ${styles.guidelinesLabel}`}>Guidelines</p>
            <ul className={styles.guidelinesList}>
              {guidelines.map((g, i) => (
                <li key={i} className={`text-color-tertiary ${styles.guideline}`}>{g}</li>
              ))}
            </ul>
          </div>
        </ScrollAnimation>
      )}
    </section>
  )
}

/* ── Page ───────────────────────────────────────────────────────── */

// Sidebar nav, grouped like a top-tier DS index (Foundations → Library) so the
// page reads as a structured reference, not a flat scroll.
const TOC = [
  ['Foundations', [
    ['typography', 'Typography'],
    ['color', 'Color'],
    ['materials', 'Materials'],
    ['spacing', 'Spacing'],
    ['radius', 'Radius'],
    ['motion', 'Motion'],
    ['accessibility', 'Accessibility'],
  ]],
  ['Library', [
    ['buttons', 'Buttons'],
    ['badges', 'Badges & tags'],
    ['inputs', 'Form inputs'],
    ['avatar', 'Avatar'],
    ['theme-toggle', 'Theme toggle'],
    ['location', 'Location'],
    ['media', 'Media'],
    ['cards', 'Cards'],
    ['data', 'Data display'],
  ]],
  ['Patterns', [
    ['patterns', 'Patterns'],
  ]],
]
const TOC_IDS = TOC.flatMap(([, items]) => items.map(([id]) => id))

function StyleGuide() {
  const [play, setPlay] = useState(false)
  const prefersReduced = useReducedMotion()
  const { copied, copy } = useCopy()
  const activeSection = useActiveSection(TOC_IDS)
  const { theme } = useTheme()
  // Resolved values for the CURRENT theme — drives the (theme-aware) contrast
  // pills on the accent + text swatches so the ratio matches what's rendered.
  const tv = THEME_VALUES[theme === 'dark' ? 'dark' : 'light']

  return (
    <>
      {/* Cover */}
      {/* No page-specific background here — the cover uses ONLY the global mesh
          backdrop (App shell), same as the front page. (A cover-only accent bloom
          used to sit here; it glowed below the header but not behind it, reading
          as an inconsistent "background starts under the nav" seam.) */}
      <section className={styles.cover}>
        <div className={styles.coverInner}>
          {/* Page hero — reveal on mount (immediate), not on scroll: it's above
              the fold on load, so a scroll trigger can leave it faded. */}
          <ScrollAnimation immediate>
            <Overline>Portfolio · 2026</Overline>
            <h1 className={`text-color-primary ${styles.coverTitle}`}>
              Design System
            </h1>
            <p className={`text-color-tertiary ${styles.coverLead}`}>
              The system behind the work — every token, material and component,
              consistent across light and dark.
            </p>
            {/* The principles, pulled out of prose into a voiced manifesto — the
                editorial hook and the clearest signal of intent (few, opinionated,
                memorable). No boxes; a quiet mono index, depth from light. */}
            <ol className={styles.principles}>
              {[
                'Depth from light — never from borders.',
                'One neutral field; contrast does the accenting.',
                'Type is the hero; whitespace is the frame.',
                'Motion stays calm — it settles, never grabs.',
              ].map((p, i) => (
                <li key={p} className={styles.principle}>
                  <span className={`font-mono ${styles.principleNum}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`text-color-primary ${styles.principleText}`}>{p}</span>
                </li>
              ))}
            </ol>
            <div className={styles.coverTags}>
              {['Inter', 'Light / Dark', 'Frosted glass', 'Design tokens'].map((t) => (
                <span
                  key={t}
                  className={`glass font-mono text-color-tertiary ${styles.coverTag}`}
                >
                  {t}
                </span>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Body with sticky index */}
      <div className={styles.body}>
        {/* Mobile in-page nav — the sticky sidebar is hidden < 1280px, so on small
            screens a collapsible disclosure carries the same grouped index. Native
            <details> (no JS); each link closes it on tap. */}
        <details className={styles.mobileToc}>
          <summary className={styles.mobileTocSummary}>
            <span className="font-mono text-color-tertiary">On this page</span>
            <svg className={styles.mobileTocChevron} width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <div className={styles.mobileTocBody}>
            {TOC.map(([group, items]) => (
              <div key={group} className={styles.tocGroup}>
                <p className={`text-color-tertiary ${styles.tocGroupLabel}`}>{group}</p>
                <ul className={styles.tocList}>
                  {items.map(([id, label]) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className={`text-color-tertiary ${styles.tocLink}`}
                        onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>

        {/* Sticky table of contents — active-section tracking */}
        <nav className={styles.toc} aria-label="On this page">
          <p className={`font-mono text-color-tertiary ${styles.tocHeading}`}>
            On this page
          </p>
          {TOC.map(([group, items]) => (
            <div key={group} className={styles.tocGroup}>
              <p className={`text-color-tertiary ${styles.tocGroupLabel}`}>{group}</p>
              <ul className={styles.tocList}>
                {items.map(([id, label]) => {
                  const isActive = activeSection === id
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`${isActive ? 'text-color-primary' : 'text-color-tertiary'} ${styles.tocLink} ${isActive ? styles.tocLinkActive : ''}`}
                      >
                        {label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className={styles.content}>
          {/* Typography */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="typography" overline="Foundations" title="Typography">
                Inter, one variable font. Each token sets its own optical size, size, weight, leading and
                tracking: optical size 14 (text design) for 12-16px, 18 for 18px, 32 (Inter Display) for 32px and up. Weights: 400 for all text, large and small, plus a 500 bold version of each 12-18px style,
                seven sizes with big jumps (12 · 14 · 16 · 18 · 32 · 48 · fluid hero; 12 for small places only), tracking set per token (tighter than Inter's own curve: −0.3% at 12 to −4% on the hero), and
                grey text made from the ink at lower opacity (light 72 / 56 / 40%, dark 64 / 48 / 32%).
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.typeFontGrid}>
                <div className={`glass-panel ${styles.typeBigPanel}`}>
                  <span className={`text-color-primary ${styles.typeAa}`}>
                    Aa
                  </span>
                  <div className={styles.typeAaRow}>
                    <span className={`text-color-primary ${styles.typeInterLabel}`}>Inter</span>
                    <MonoMeta>Aa–Zz · 0–9</MonoMeta>
                  </div>
                </div>
                <div className={styles.typeWeightCol}>
                  <div className={`glass-panel ${styles.typeWeightCard}`}>
                    <span className={`text-color-primary ${styles.typeAg}`} style={{ fontWeight: 'var(--weight-book)' }}>Ag</span>
                    <div className={styles.typeWeightText}>
                      <p className={`text-color-primary ${styles.typeWeightName}`}>Regular</p>
                      <MonoMeta>weight 400</MonoMeta>
                    </div>
                  </div>
                  <div className={`glass-panel ${styles.typeWeightCard}`}>
                    <span className={`text-color-primary ${styles.typeAg}`} style={{ fontWeight: 'var(--weight-medium)' }}>Ag</span>
                    <div className={styles.typeWeightText}>
                      <p className={`text-color-primary ${styles.typeWeightName}`}>Medium</p>
                      <MonoMeta>weight 500</MonoMeta>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Type scale · semantic roles</Overline>
                {/* The canonical specimen ladder: the live glyphs at true size on
                    the left, the spec (token · size/leading · weight · tracking) as
                    a quiet right-aligned mono column. Rows part on a hairline — no
                    boxes. Largest → smallest, so the page demonstrates its own scale. */}
                <div className={styles.typeLadder}>
                  {typeScale.map((t) => (
                    <div key={t.label} className={styles.typeLadderRow}>
                      <span className={`${t.cls} text-color-primary ${styles.typeLadderSample}`}>
                        {SAMPLE}
                      </span>
                      <span className={styles.typeLadderSpec}>
                        <span className="font-mono text-color-tertiary">{t.label}</span>
                        <span className="font-mono text-color-tertiary">
                          {t.size} · {t.weight} · {t.track}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>In running text · type-body</Overline>
                <p className={`type-body text-color-tertiary ${styles.runningText}`}>
                  Type is the hero. Set in Inter across two weights, every role pairs a
                  size with its line-height and tracking so paragraphs hold a calm, even rhythm
                  at any length. Tracking set per token keeps body copy open and
                  headlines dense, which keeps long reading comfortable and unhurried.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Character set · Inter</Overline>
                <div className={styles.charGrid}>
                  {GLYPHS.map((g, i) => (
                    <div key={i} className={`glass-item ${styles.charCell}`}>
                      <span className={`text-color-primary ${styles.charGlyph}`}>{g}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </section>

          {/* Color */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="color" overline="Foundations" title="Color">
                Two tiers — a primitive neutral ramp, mapped to semantic roles (surface, text,
                border) that invert between light and dark, plus a set of feedback colours.
                Nothing is hard-coded.
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Light ⇄ Dark mapping</Overline>
                <p className={`text-color-tertiary ${styles.sectionLead}`}>
                  One role, two values — components reference the role, never a raw colour, so the
                  whole UI inverts cleanly. Light value, then dark.
                </p>
                <div className={styles.mappingList}>
                  {[...surfaces, ...texts].map((r) => (
                    <div key={r.token} className={`surface-2 ${styles.mappingRow}`}>
                      <div className={styles.mappingMeta}>
                        <span className={`text-color-primary ${styles.colorTitle}`}>{r.title}</span>
                        <MonoMeta>{r.token}</MonoMeta>
                      </div>
                      <div className={styles.mappingChips}>
                        <span className={`${styles.mappingChip} ${styles.swatchHairline}`} style={{ background: r.light }} />
                        <MonoMeta>{r.light}</MonoMeta>
                        <span className={styles.mappingArrow} aria-hidden="true">⇄</span>
                        <span className={`${styles.mappingChip} ${styles.swatchHairline}`} style={{ background: r.dark }} />
                        <MonoMeta>{r.dark}</MonoMeta>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Light ⇄ Dark · in context</Overline>
                <p className={`text-color-tertiary ${styles.sectionLead}`}>
                  The same composition in both themes — surface, text hierarchy and the one accent,
                  each pulled from its semantic role. The contrast pill is computed, not guessed.
                </p>
                <div className={styles.themeSplit}>
                  <ThemePreview name="Light" t={THEME_VALUES.light} />
                  <ThemePreview name="Dark" t={THEME_VALUES.dark} />
                </div>
              </div>
            </ScrollAnimation>

            <div className={styles.colorBands}>
            <div className={styles.colorBand}>
              {/* Primitives — neutral ramp */}
              <ScrollAnimation>
                <div>
                  <Overline>Primitives · neutral ramp</Overline>
                  <div className={styles.rampGrid}>
                    {neutrals.map(([step, hex]) => (
                      <div key={step} className={styles.swatchCol}>
                        <CopySwatch
                          value={hex}
                          copyKey={`neutral-${step}`}
                          copied={copied}
                          onCopy={copy}
                          faceClassName={styles.swatchHairline}
                          swatchStyle={{ backgroundColor: `var(--neutral-${step})` }}
                        />
                        <span className={`font-mono text-color-primary ${styles.swatchStep}`}>{step}</span>
                        <span className={`font-mono text-color-tertiary ${styles.swatchHex}`}>{hex}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Primitives — transparent light (white α), per-swatch like the solid ramps */}
              <ScrollAnimation>
                <div>
                  <Overline>Primitives · transparent light (white α)</Overline>
                  <div className={styles.rampGrid}>
                    {transparentSteps.map((s) => (
                      <div key={s} className={styles.swatchCol}>
                        <CopySwatch
                          value={`--transparent-light-${s}`}
                          copyKey={`tl-${s}`}
                          copied={copied}
                          onCopy={copy}
                          faceClassName={styles.swatchHairline}
                          swatchStyle={{
                            backgroundColor: 'var(--neutral-800)',
                            backgroundImage: `linear-gradient(var(--transparent-light-${s}), var(--transparent-light-${s})), repeating-conic-gradient(var(--neutral-600) 0% 25%, var(--neutral-900) 0% 50%)`,
                            backgroundSize: 'auto, 12px 12px',
                          }}
                        />
                        <span className={`font-mono text-color-primary ${styles.swatchStep}`}>{s}</span>
                        <span className={`font-mono text-color-tertiary ${styles.swatchHex}`}>{s}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Primitives — transparent dark (black α) */}
              <ScrollAnimation>
                <div>
                  <Overline>Primitives · transparent dark (black α)</Overline>
                  <div className={styles.rampGrid}>
                    {transparentSteps.map((s) => (
                      <div key={s} className={styles.swatchCol}>
                        <CopySwatch
                          value={`--transparent-dark-${s}`}
                          copyKey={`td-${s}`}
                          copied={copied}
                          onCopy={copy}
                          faceClassName={styles.swatchHairline}
                          swatchStyle={{
                            backgroundColor: 'var(--neutral-100)',
                            backgroundImage: `linear-gradient(var(--transparent-dark-${s}), var(--transparent-dark-${s})), repeating-conic-gradient(var(--neutral-300) 0% 25%, var(--neutral-0) 0% 50%)`,
                            backgroundSize: 'auto, 12px 12px',
                          }}
                        />
                        <span className={`font-mono text-color-primary ${styles.swatchStep}`}>{s}</span>
                        <span className={`font-mono text-color-tertiary ${styles.swatchHex}`}>{s}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Primitives — status ramps (success / warning / error / info) */}
              {statusRamps.map((ramp) => (
                <ScrollAnimation key={ramp.key}>
                  <div>
                    <Overline>Primitives · {ramp.label}</Overline>
                    <div className={styles.rampGrid}>
                      {statusSteps.map((step, i) => (
                        <div key={step} className={styles.swatchCol}>
                          <CopySwatch
                            value={ramp.hexes[i]}
                            copyKey={`${ramp.key}-${step}`}
                            copied={copied}
                            onCopy={copy}
                            faceClassName={styles.swatchHairline}
                            swatchStyle={{ backgroundColor: `var(--${ramp.key}-${step})` }}
                          />
                          <span className={`font-mono text-color-primary ${styles.swatchStep}`}>{step}</span>
                          <span className={`font-mono text-color-tertiary ${styles.swatchHex}`}>{ramp.hexes[i]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>

            <div className={styles.colorBand}>
              {/* Accent — its own lone specimen moment */}
              <ScrollAnimation>
                <div>
                  <Overline>Accent · ink</Overline>
                  <div className={styles.accentStage}>
                    <span className={`bg-accent ${styles.accentBlock}`} />
                    <div className={styles.accentInfo}>
                      <span className={`text-color-primary ${styles.colorTitle}`}>Accent · Ink</span>
                      <p className={`text-color-tertiary ${styles.accentBlurb}`}>
                        The accent is the highest-contrast ink for its ground — white on dark,
                        black on light. All colour comes from project imagery; the chrome stays
                        monochrome throughout.
                      </p>
                      <div className={styles.accentTokens}>
                        <MonoMeta>bg-accent</MonoMeta>
                        <MonoMeta>neutral-0 dark · neutral-1000 light</MonoMeta>
                        <ContrastPill fg={tv.accent} bg={tv.surface} large />
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Semantic roles → Surfaces */}
              <ScrollAnimation>
                <div>
                  <Overline>Semantic · surfaces</Overline>
                  <div className={styles.threeCol}>
                    {surfaces.map((s) => (
                      <div key={s.token} className={styles.colorItem}>
                        <div className={`${s.cls} ${styles.colorSwatchLg} ${styles.swatchHairline}`} />
                        <ColorLabel {...s} />
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Text */}
              <ScrollAnimation>
                <div>
                  <Overline>Semantic · text</Overline>
                  <div className={styles.threeCol}>
                    {texts.map((s) => (
                      <div key={s.token} className={styles.colorItem}>
                        <div className={`bg-surface-color-secondary ${styles.textSwatch}`}>
                          <span className={`${s.cls} ${styles.textSwatchAg}`}>Ag</span>
                          <span className={styles.swatchPillTR}>
                            <ContrastPill fg={theme === 'dark' ? s.dark : s.light} bg={tv.surface2} />
                          </span>
                        </div>
                        <ColorLabel {...s} />
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Borders */}
              <ScrollAnimation>
                <div>
                  <Overline>Semantic · borders</Overline>
                  <div className={styles.threeCol}>
                    {borders.map((s) => (
                      <div key={s.title} className={styles.colorItem}>
                        <div className={`bg-surface-color-secondary ${styles.borderSwatch}`}>
                          <div className={`${s.cls} ${styles.borderInner}`} />
                        </div>
                        <ColorLabel {...s} />
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feedback / status */}
              <ScrollAnimation>
                <div>
                  <Overline>Semantic · feedback</Overline>
                  <div className={styles.feedbackGrid}>
                    {feedback.map((f) => (
                      <div key={f.token} className={styles.colorItem}>
                        <CopySwatch
                          value={f.token}
                          copyKey={f.token}
                          copied={copied}
                          onCopy={copy}
                          faceClassName={`${f.soft} ${styles.feedbackSwatch}`}
                        >
                          <span className={`${f.text} ${styles.feedbackTitle}`}>{f.title}</span>
                        </CopySwatch>
                        <div className={styles.colorLabel}>
                          <span className={`text-color-primary ${styles.colorTitle}`}>{f.title}</span>
                          <MonoMeta>{f.token}</MonoMeta>
                          <MonoMeta className="text-color-tertiary">L {f.light} · D {f.dark}</MonoMeta>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>
            </div>
            </div>
          </section>

          {/* Materials */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="materials" overline="Foundations" title="Materials">
                Frosted-glass surfaces — the signature of the refresh. Shown over color so the blur
                reads. Panels use a stronger fill so text stays legible.
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div
                className={styles.materialsShowcase}
                style={{
                  background:
                    'linear-gradient(135deg, var(--accent) 0%, var(--neutral-600) 55%, var(--neutral-900) 100%)',
                }}
              >
                <div className={styles.materialsGrid}>
                  <div className={`glass ${styles.materialCard}`}>
                    <p className={`text-color-primary ${styles.materialName}`}>.glass</p>
                    <p className={`text-color-tertiary ${styles.materialDesc}`}>
                      Bars &amp; chrome. Lighter tint, 16px blur.
                    </p>
                  </div>
                  <div className={`glass-panel ${styles.materialCard}`}>
                    <p className={`text-color-primary ${styles.materialName}`}>.glass-panel</p>
                    <p className={`text-color-tertiary ${styles.materialDesc}`}>
                      Menus &amp; overlays. Stronger scrim, 24px blur.
                    </p>
                  </div>
                  {/* Nav glass tokens (2026-12-02): the header bar's three tints. */}
                  {[
                    ['--glass-nav-hero', 'Nav over the hero photo, both modes. 20% near-black.'],
                    ['--glass-nav', 'Nav in light mode away from the hero. 30% near-black.'],
                    ['--glass-nav-dark', 'Nav in dark mode away from the hero. 38% dark grey, lifts gently off black.'],
                  ].map(([token, desc]) => (
                    <div
                      key={token}
                      className={styles.materialCard}
                      style={{
                        background: `var(${token})`,
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        color: 'var(--text-on-media)',
                      }}
                    >
                      <p className={styles.materialName}>{token}</p>
                      <p className={styles.materialDesc} style={{ color: 'var(--transparent-light-64)' }}>{desc}</p>
                    </div>
                  ))}
                  <div className={`glass-panel ${styles.materialItemCard}`}>
                    <p className={`font-mono text-color-tertiary ${styles.materialItemLabel}`}>
                      .glass-item
                    </p>
                    <div className={`glass-item glass-item-active text-color-primary ${styles.materialItemRow}`}>
                      Active row
                    </div>
                    <div className={`glass-item text-color-tertiary ${styles.materialItemRow}`}>
                      Hover row
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Glass lab — chips floating over a moving gradient so the blur reads */}
            <ScrollAnimation>
              <div className={styles.glassLab}>
                <div
                  aria-hidden="true"
                  className={`${styles.glassLabStage} ${prefersReduced ? '' : styles.glassLabStageAnim}`}
                />
                <div className={styles.glassLabChips}>
                  <div className={`glass ${styles.glassLabChip}`}>
                    <span className={`text-color-primary ${styles.glassLabChipName}`}>.glass</span>
                    <span className={`font-mono text-color-tertiary ${styles.glassLabChipMeta}`}>16px blur · lighter tint</span>
                  </div>
                  <div className={`glass-panel ${styles.glassLabChip}`}>
                    <span className={`text-color-primary ${styles.glassLabChipName}`}>.glass-panel</span>
                    <span className={`font-mono text-color-tertiary ${styles.glassLabChipMeta}`}>24px blur · stronger scrim</span>
                  </div>
                </div>
                <span className={`font-mono text-color-tertiary ${styles.glassLabCaption}`}>
                  Glass lab · chips float over a moving gradient — compare how each material blurs the motion behind it
                </span>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Blur &amp; saturation tokens</Overline>
                <p className={`text-color-tertiary ${styles.sectionLead}`}>
                  Shown frosting a busy backdrop so each step actually reads — sm is a whisper,
                  lg a heavy frost; saturate keeps colour alive through the blur.
                </p>
                <div className={styles.blurStage}>
                  {[
                    ['--glass-blur-sm', '8px', 'blur(var(--glass-blur-sm))'],
                    ['--glass-blur-md', '16px', 'blur(var(--glass-blur-md))'],
                    ['--glass-blur-lg', '24px', 'blur(var(--glass-blur-lg))'],
                    ['--glass-saturate', '180%', 'blur(var(--glass-blur-sm)) saturate(var(--glass-saturate))'],
                  ].map(([name, val, filter]) => (
                    <div
                      key={name}
                      className={styles.blurSwatch}
                      style={{ backdropFilter: filter, WebkitBackdropFilter: filter }}
                    >
                      <span className={`font-mono ${styles.blurSwatchName}`}>{name}</span>
                      <span className={`font-mono ${styles.blurSwatchVal}`}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            {/* Elevation / shadow scale */}
            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Elevation · shadow scale</Overline>
                <p className={`text-color-tertiary ${styles.elevationLead}`}>
                  For solid (non-glass) surfaces. Theme-aware — tight and subtle in light, deeper
                  and softer in dark.
                </p>
                <div className={`surface-3 ${styles.elevationStage}`}>
                  <div className={styles.elevationGrid}>
                    {elevation.map((e) => (
                      <div key={e.token} className={styles.colorItem}>
                        <div
                          className={`surface-1 ${styles.elevationCard}`}
                          style={{ boxShadow: `var(${e.token})` }}
                        />
                        <div className={styles.colorLabel}>
                          <span className={`text-color-primary ${styles.colorTitle}`}>{e.name}</span>
                          <MonoMeta>{e.token}</MonoMeta>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Atmosphere — the hero light-field */}
            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Atmosphere · hero light-field</Overline>
                <p className={`text-color-tertiary ${styles.sectionLead}`}>
                  A WebGL light-field behind the front-page hero — colour as light, never paint.
                  Dark theme only: one soft bloom entering from the top edge, breathing almost
                  imperceptibly, fading to nothing over its lower third so it melts into the flat
                  ground. On light the ground stays flat. Paused offscreen and when the tab is
                  hidden; a single still frame under reduced motion.
                </p>
                <div className={styles.atmosphereStage}>
                  <Atmosphere preset="halo" contained />
                  <span className={`font-mono ${styles.atmosphereCaption}`}>
                    halo · one bloom, top edge · light enters from above
                  </span>
                </div>
              </div>
            </ScrollAnimation>
          </section>

          {/* Spacing */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="spacing" overline="Foundations" title="Spacing">
                A consistent rhythm built on a 4px base.
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Spacing scale · component rhythm</Overline>
                <div className={styles.spacingList}>
                  {spacingScale.filter((s) => s.px < 128).map((s) => (
                    <div key={s.name} className={styles.spacingRow}>
                      <div className={`bg-accent ${styles.spacingBar}`} style={{ width: `${s.px}px` }} />
                      <MonoMeta className="text-color-tertiary">{s.name}</MonoMeta>
                      <MonoMeta>{s.px}px</MonoMeta>
                      {SPACING_USE[s.px] && (
                        <MonoMeta className={`text-color-tertiary ${styles.spacingUse}`}>
                          {SPACING_USE[s.px]}
                        </MonoMeta>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Section rhythm · sparse large end</Overline>
                <div className={styles.spacingList}>
                  {spacingScale.filter((s) => s.px >= 128).map((s) => (
                    <div key={s.name} className={styles.spacingRow}>
                      <div className={`bg-accent ${styles.spacingBar}`} style={{ width: `${s.px}px` }} />
                      <MonoMeta className="text-color-tertiary">{s.name}</MonoMeta>
                      <MonoMeta>{s.px}px</MonoMeta>
                      {SPACING_USE[s.px] && (
                        <MonoMeta className={`text-color-tertiary ${styles.spacingUse}`}>
                          {SPACING_USE[s.px]}
                        </MonoMeta>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </section>

          {/* Radius */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="radius" overline="Foundations" title="Radius">
                A small, deliberate set of corner radii — tight by design.
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Radius scale</Overline>
                <div className={styles.radiusGrid}>
                  {radiusScale.map((r) => (
                    <div key={r.name} className={styles.radiusItem}>
                      <div
                        className={`surface-3 ${styles.radiusSwatch}`}
                        style={{ borderRadius: r.css }}
                      />
                      <div className={styles.radiusMetaRow}>
                        <MonoMeta className="text-color-tertiary">{r.name}</MonoMeta>
                        <MonoMeta>{r.val}</MonoMeta>
                      </div>
                    </div>
                  ))}
                </div>
                <p className={`font-mono text-color-tertiary ${styles.radiusNote}`}>
                  --radius-lg / xl / 2xl all clamp to 8px (the 2026 tight cap). Cards, panels,
                  bars and images cap at 8; the pill is reserved for circular elements + chips. Every corner,
                  pills and circles included, is a plain round corner (no squircles).
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Everything clamps to 8px</Overline>
                <p className={`text-color-tertiary ${styles.sectionLead}`}>
                  Three differently-named tokens, one corner. The larger steps resolve to the
                  same 8px cap — so nothing on the site rounds harder than this.
                </p>
                <div className={styles.radiusGrid}>
                  {[
                    ['--radius-lg', 'lg → 8'],
                    ['--radius-xl', 'xl → 8'],
                    ['--radius-2xl', '2xl → 8'],
                  ].map(([token, label]) => (
                    <div key={token} className={styles.radiusItem}>
                      <div
                        className={`surface-3 ${styles.radiusSwatch}`}
                        style={{ borderRadius: `var(${token})` }}
                      />
                      <div className={styles.radiusMetaRow}>
                        <MonoMeta className="text-color-tertiary">{token}</MonoMeta>
                        <MonoMeta>{label}</MonoMeta>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </section>

          {/* Motion */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="motion" overline="Foundations" title="Motion">
                Calm, purposeful motion. Durations scale with distance; entrances
                decelerate and settle, exits accelerate away.
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.twoCol}>
                <div className={styles.group}>
                  <Overline>Duration</Overline>
                  <div className={`surface-2 ${styles.motionTokenList}`}>
                    {durations.map((d) => (
                      <div key={d.name} className={styles.motionTokenRow}>
                        <MonoMeta className="text-color-tertiary">{d.name}</MonoMeta>
                        <MonoMeta>{d.ms}</MonoMeta>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={styles.group}>
                  <Overline>Easing</Overline>
                  <div className={`surface-2 ${styles.motionTokenList}`}>
                    {easings.map((e) => (
                      <div key={e.name} className={styles.motionTokenRow}>
                        <MonoMeta className="text-color-tertiary">{e.name}</MonoMeta>
                        <MonoMeta>cubic-bezier({e.curve})</MonoMeta>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Live examples */}
            <ScrollAnimation>
              <div className={styles.motionExamples}>
                {/* Easing — same distance & duration, different curve */}
                <div className={`glass-panel ${styles.motionPanel}`}>
                  <div className={styles.motionPanelHead}>
                    <span className={`font-mono text-color-tertiary ${styles.motionLabel}`}>
                      Easing · same distance & duration
                    </span>
                    <button
                      onClick={() => setPlay((p) => !p)}
                      className={`type-label bg-surface-color-contrast-primary text-color-contrast-primary ${styles.playButton}`}
                    >
                      Play ▸
                    </button>
                  </div>
                  <div className={styles.trackList}>
                    {easings.map((e) => (
                      <div key={e.name} className={styles.trackRow}>
                        <EasingCurve curve={e.curve} />
                        <span className={`font-mono text-color-tertiary ${styles.trackName}`}>{e.name}</span>
                        <div className={styles.track}>
                          <span
                            className={`bg-accent ${styles.trackDot}`}
                            style={{
                              left: play ? 'calc(100% - 20px)' : '4px',
                              transition: prefersReduced ? 'none' : `left 700ms cubic-bezier(${e.curve})`,
                            }}
                          />
                        </div>
                        <span className={`font-mono text-color-tertiary ${styles.trackCurve}`}>
                          cubic-bezier({e.curve})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Duration — same easing, different speed */}
                <div className={`glass-panel ${styles.motionPanel}`}>
                  <span className={`font-mono text-color-tertiary ${styles.motionLabel}`}>
                    Duration · same easing (ease-standard)
                  </span>
                  <div className={`${styles.trackList} ${styles.panelLabelMt}`}>
                    {durations.map((d) => (
                      <div key={d.name} className={styles.trackRow}>
                        <span className={`font-mono text-color-tertiary ${styles.trackName}`}>{d.name}</span>
                        <div className={styles.track}>
                          <span
                            className={`bg-surface-color-contrast-primary ${styles.trackDot}`}
                            style={{
                              left: play ? 'calc(100% - 20px)' : '4px',
                              transition: `left ${d.ms} var(--ease-standard)`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interaction patterns */}
                <div className={styles.interactionGrid}>
                  <div className={`glass-panel ${styles.interactionCard}`}>
                    <span className={`font-mono text-color-tertiary ${styles.motionLabel}`}>Hover · lift</span>
                    <div className={styles.interactionStage}>
                      <div className={`bg-surface-color-tertiary ${styles.liftTile}`} />
                    </div>
                    <span className="type-caption text-color-tertiary">Hover the tile</span>
                  </div>

                  <div className={`glass-panel ${styles.interactionCard}`}>
                    <span className={`font-mono text-color-tertiary ${styles.motionLabel}`}>Press · scale</span>
                    <div className={styles.interactionStage}>
                      <button className={`bg-surface-color-contrast-primary ${styles.pressTile}`} />
                    </div>
                    <span className="type-caption text-color-tertiary">Click &amp; hold</span>
                  </div>

                  <div className={`glass-panel ${styles.interactionCard}`}>
                    <span className={`font-mono text-color-tertiary ${styles.motionLabel}`}>Reveal · fade + rise</span>
                    <div className={styles.interactionStage}>
                      <div
                        className={`bg-accent ${styles.revealTile}`}
                        style={{
                          opacity: play ? 1 : 0,
                          transform: play ? 'none' : 'translateY(12px)',
                          transition: 'opacity 600ms var(--ease-decelerate), transform 600ms var(--ease-decelerate)',
                        }}
                      />
                    </div>
                    <span className="type-caption text-color-tertiary">Tap Play above</span>
                  </div>
                </div>

                {/* Owned motion layer — live staggered reveal */}
                <div className={styles.motionSubBlock}>
                  <span className={`font-mono text-color-tertiary ${styles.motionLabel}`}>
                    Presets · the owned motion layer (&lt;Reveal&gt; + &lt;Stagger&gt;)
                  </span>
                  <Stagger key={play ? 'on' : 'off'} className={styles.revealRow}>
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <Reveal key={i} preset="fade-up" className={`bg-accent-soft ${styles.revealChip}`} />
                    ))}
                  </Stagger>
                  <span className={`type-caption text-color-tertiary ${styles.motionCaption}`}>
                    fade · fade-up · scale-in · stagger · hover-lift · press · scroll-reveal · page-transition — tap Play to replay
                  </span>
                </div>

                {/* The eight .fx-* presets — discoverable specimens */}
                <div className={styles.motionSubBlock}>
                  <span className={`font-mono text-color-tertiary ${styles.motionLabel}`}>
                    Presets · the eight .fx-* utility classes
                  </span>
                  <div key={play ? 'fx-on' : 'fx-off'} className={styles.fxGrid}>
                    {fxPresets.map((p) => {
                      // .is-visible reveals the .fx-reveal family; on Play (or reduced motion) show it.
                      const revealed = play || prefersReduced
                      let stage
                      if (p.kind === 'stagger') {
                        stage = (
                          <div className={`fx-stagger ${styles.fxStaggerRow}`}>
                            {[0, 1, 2].map((i) => (
                              <span
                                key={i}
                                className={`bg-accent-soft fx-reveal fx-fade-up ${revealed ? 'is-visible' : ''} ${styles.fxStaggerDot}`}
                                style={{ '--i': i }}
                              />
                            ))}
                          </div>
                        )
                      } else if (p.kind === 'interactive') {
                        stage = (
                          <span
                            tabIndex={0}
                            className={`bg-accent-soft ${p.cls} ${styles.fxDot}`}
                          />
                        )
                      } else if (p.kind === 'enter') {
                        // Re-runs its keyframe whenever Play flips (the grid key remounts it).
                        stage = (
                          <span className={`bg-accent-soft ${prefersReduced ? '' : p.cls} ${styles.fxDot}`} />
                        )
                      } else {
                        // reveal family
                        stage = (
                          <span
                            className={`bg-accent-soft ${p.cls} ${revealed ? 'is-visible' : ''} ${styles.fxDot}`}
                          />
                        )
                      }
                      return (
                        <div key={p.name} className={`glass-panel ${styles.fxCard}`}>
                          <div className={styles.fxStage}>{stage}</div>
                          <span className={`font-mono text-color-primary ${styles.fxName}`}>{p.name}</span>
                          <span className="type-caption text-color-tertiary">{p.desc}</span>
                        </div>
                      )
                    })}
                  </div>
                  <span className={`type-caption text-color-tertiary ${styles.motionCaption}`}>
                    Entrance presets replay on Play · hover-lift &amp; press respond to pointer / focus
                  </span>
                </div>
              </div>
            </ScrollAnimation>
          </section>

          {/* Accessibility — a cross-cutting foundation (it governs contrast, focus,
              motion & targets). Commitments + a real keyboard map, verified against the
              components: native buttons/inputs, the segmented theme toggle, the chart
              tooltips, the lightbox's Escape/Arrow handlers. */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="accessibility" overline="Foundations" title="Accessibility">
                Built to be used by everyone — legible contrast, visible focus, full keyboard
                operation, and motion that respects personal settings.
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Commitments</Overline>
                <div className={styles.a11yGrid}>
                  {[
                    ['Contrast', 'Text meets WCAG AA — 4.5:1 for body copy, 3:1 for large text and UI.'],
                    ['Focus', 'Every interactive element shows a two-tone focus-visible ring.'],
                    ['Reduced motion', 'prefers-reduced-motion is honored throughout — entrances snap to their final state.'],
                    ['Hit targets', 'Interactive controls keep a comfortable target of at least 44px.'],
                    ['Keyboard', 'The whole site is operable without a mouse, in a logical reading order.'],
                    ['Meaning', 'Labels, roles and alt text carry intent — never colour alone.'],
                  ].map(([t, d]) => (
                    <div key={t} className={`surface-2 ${styles.a11yCard}`}>
                      <span className={`text-color-primary ${styles.a11yCardTitle}`}>{t}</span>
                      <span className={`text-color-tertiary ${styles.a11yCardDesc}`}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.group}>
                <Overline>Keyboard map</Overline>
                <div className={`surface-2 ${styles.a11yTable}`}>
                  {[
                    ['Buttons & links', 'Tab', 'Move focus'],
                    ['', 'Enter / Space', 'Activate'],
                    ['Theme toggle', 'Tab', 'Focus each option'],
                    ['', 'Enter / Space', 'Switch theme'],
                    ['Form inputs', 'Tab', 'Move between fields'],
                    ['', 'Type', 'Edit — errors link via aria-describedby'],
                    ['Data display', 'Tab / hover', 'Reveal the point’s tooltip'],
                    ['Lightbox', 'Esc', 'Close'],
                    ['', '← / →', 'Previous / next image'],
                  ].map(([ctx, key, action], i) => (
                    <div key={i} className={`${styles.a11yRow} ${!ctx ? styles.a11yRowCont : ''}`}>
                      <span className={`text-color-primary ${styles.a11yCtx}`}>{ctx}</span>
                      <kbd className={`font-mono ${styles.a11yKey}`}>{key}</kbd>
                      <span className={`text-color-tertiary ${styles.a11yAction}`}>{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </section>

          {/* ── Library: every component documented in its own section
              (name → one-line purpose → live staged examples → terse guidelines),
              following the per-component doc pattern of Polaris / Material / Geist. ── */}
          <section className={styles.librarySection}>
            <ScrollAnimation>
              <SectionHeading overline="Library" title="Components">
                The reusable pieces these pages are built from — each shown live,
                with its variants and states. Examples sit on the frosted-glass
                material: depth from light, never hard borders.
              </SectionHeading>
            </ScrollAnimation>

            <ComponentSection
              id="buttons"
              name="Buttons"
              purpose="Trigger an action — submit a form, open a dialog, or move to the next step."
              guidelines={[
                'Use one primary button per view — it marks the single most important action.',
                'Label with a verb: Save, Send, View — never “Click here”.',
                'Step down to outline, glass or ghost for secondary and tertiary actions.',
              ]}
            >
              <div className={styles.demoGrid}>
                <Tile label="Primary"><Button variant="primary">Save changes</Button></Tile>
                <Tile label="Secondary"><Button variant="secondary">Cancel</Button></Tile>
                <Tile label="Accent"><Button variant="accent">Get started</Button></Tile>
                <Tile label="Outline"><Button variant="outline">Learn more</Button></Tile>
                <Tile label="Glass"><Button variant="glass">Contact</Button></Tile>
                <Tile label="Ghost"><Button variant="ghost">Dismiss</Button></Tile>
                <Tile label="Sizes">
                  <div className={styles.btnRow}>
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </Tile>
                <Tile label="Loading"><Button loading>Saving</Button></Tile>
                <Tile label="Disabled"><Button disabled>Unavailable</Button></Tile>
                <Tile label="Icon only">
                  <div className={styles.btnRow}>
                    <Button variant="primary" iconOnly={<ArrowIcon />} aria-label="Continue" />
                    <Button variant="ghost" iconOnly={<PlusIcon />} aria-label="Add item" />
                  </div>
                </Tile>
              </div>
              <div className={styles.demoSub}>
                <p className={`font-mono text-color-tertiary ${styles.demoSubLabel}`}>Anatomy</p>
                <Anatomy
                  stage={
                    <Button
                      variant="primary"
                      size="lg"
                      iconRight={<ArrowIcon />}
                      style={{ boxShadow: '0 0 0 2px var(--surface-color-primary), 0 0 0 4px var(--focus-ring)' }}
                    >
                      Continue
                    </Button>
                  }
                  parts={[
                    { n: 1, label: 'Container', desc: 'Padded surface — the full hit target.', top: '50%', left: '-4%' },
                    { n: 2, label: 'Label', desc: 'A verb that names the action.', top: '128%', left: '40%' },
                    { n: 3, label: 'Icon slot', desc: 'Optional leading or trailing glyph.', top: '-28%', left: '82%' },
                    { n: 4, label: 'Focus ring', desc: 'Two-tone ring, shown on keyboard focus.', top: '-28%', left: '104%' },
                  ]}
                />
              </div>
              <div className={styles.demoSub}>
                <p className={`font-mono text-color-tertiary ${styles.demoSubLabel}`}>States</p>
                <div className={styles.demoGrid}>
                  <Tile label="Default"><Button variant="primary">Button</Button></Tile>
                  <Tile label="Hover">
                    <Button variant="primary" style={{ backgroundColor: 'color-mix(in oklch, var(--surface-color-contrast-primary), var(--surface-color-primary) 14%)' }}>Button</Button>
                  </Tile>
                  <Tile label="Focus">
                    <Button variant="primary" style={{ boxShadow: '0 0 0 2px var(--surface-color-primary), 0 0 0 4px var(--focus-ring)' }}>Button</Button>
                  </Tile>
                  <Tile label="Disabled"><Button variant="primary" disabled>Button</Button></Tile>
                </div>
              </div>
              <div className={styles.demoSub}>
                <p className={`font-mono text-color-tertiary ${styles.demoSubLabel}`}>Best practice</p>
                <div className={styles.doDont}>
                  <div className={`surface-2 ${styles.ddCard}`}>
                    <p className={`font-mono ${styles.ddMark}`}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Do
                    </p>
                    <div className={styles.ddExample}>
                      <Button variant="primary">Save</Button>
                      <Button variant="ghost">Cancel</Button>
                    </div>
                    <p className={`text-color-tertiary ${styles.ddCaption}`}>
                      One primary action per view — it marks the single most important step.
                    </p>
                  </div>
                  <div className={`surface-2 ${styles.ddCard}`}>
                    <p className={`font-mono ${styles.ddMark} ${styles.ddMarkAvoid}`}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                      Avoid
                    </p>
                    <div className={styles.ddExample}>
                      <Button variant="primary">Save</Button>
                      <Button variant="primary">Send</Button>
                      <Button variant="primary">Share</Button>
                    </div>
                    <p className={`text-color-tertiary ${styles.ddCaption}`}>
                      Competing primaries — nothing reads as the one main action.
                    </p>
                  </div>
                </div>
              </div>
            </ComponentSection>

            <ComponentSection
              id="badges"
              name="Badges & tags"
              purpose="Label and categorize — a status, a tag, or a small count."
              guidelines={[
                'Keep labels to one or two words.',
                'Reserve the accent tone for genuinely new or featured items.',
              ]}
            >
              <div className={styles.demoGrid}>
                <Tile label="Solid"><Badge variant="solid">Featured</Badge></Tile>
                <Tile label="Outline"><Badge variant="outline">Available</Badge></Tile>
                <Tile label="Active"><Badge variant="active">Archived</Badge></Tile>
                <Tile label="Accent tone"><Badge tone="accent">New</Badge></Tile>
                <Tile label="Tags · medium">
                  <div className={styles.tagRow}>
                    <Badge size="md">Product Design</Badge>
                  </div>
                </Tile>
              </div>
            </ComponentSection>

            <ComponentSection
              id="inputs"
              name="Form inputs"
              purpose="Collect text from people — with a label, a hint, and inline validation."
              guidelines={[
                'Always pair an input with a visible label.',
                'Show errors inline, beneath the field, in plain language.',
              ]}
            >
              <div className={styles.inputCol}>
                <Input label="Email" type="email" placeholder="you@example.com" hint="We'll never share it." />
                <Input label="Message" multiline placeholder="Tell me about your project…" error="This field is required." />
              </div>
              <div className={styles.demoSub}>
                <p className={`font-mono text-color-tertiary ${styles.demoSubLabel}`}>Anatomy</p>
                <Anatomy
                  vertical
                  stage={
                    <div className={styles.anatomyInput}>
                      <Input label="Email" type="email" placeholder="you@example.com" hint="We'll never share it." />
                    </div>
                  }
                  parts={[
                    { n: 1, label: 'Label', desc: 'Always visible — names the field.', top: '6%', left: '-8%' },
                    { n: 2, label: 'Field', desc: 'The input surface and hit target — shows muted placeholder text until typed.', top: '50%', left: '-8%' },
                    { n: 3, label: 'Hint', desc: 'Quiet help, linked via aria-describedby.', top: '94%', left: '-8%' },
                  ]}
                />
              </div>
            </ComponentSection>

            <ComponentSection
              id="avatar"
              name="Avatar"
              purpose="Represent a person — a photo (or initials) paired with a name and role."
            >
              <div className={styles.demoGrid}>
                <Tile label="Photo + name">
                  <Avatar name="Simon Knudsen" title="Product Designer" size="small" />
                </Tile>
              </div>
            </ComponentSection>

            <ComponentSection
              id="theme-toggle"
              name="Theme toggle"
              purpose="Switch between light and dark — a segmented control with a calm full-page colour cross-fade (View Transitions)."
            >
              <div className={styles.demoGrid}>
                <Tile label="Light / Dark"><ThemeToggle /></Tile>
              </div>
            </ComponentSection>

            <ComponentSection
              id="location"
              name="Location"
              purpose="Show where I'm based and the local time — a quiet, live status."
            >
              <div className={styles.demoGrid}>
                <Tile label="Live"><Location /></Tile>
              </div>
            </ComponentSection>

            <ComponentSection
              id="media"
              name="Media"
              purpose="Display images responsively — lazy-loaded, revealed on scroll, capped to an 8px radius."
              guidelines={[
                'Give every image descriptive alt text; decorative ones take empty alt.',
                'Corners stay at 8px — the project-wide radius cap.',
              ]}
            >
              <div className={styles.mediaGrid}>
                <Tile label="16:9">
                  <Media src="/projects/apple-home-app/images/hero" alt="" aspect="aspect-video" rounded="rounded-xl" />
                </Tile>
                <Tile label="1:1">
                  <Media src="/projects/apple-home-app/images/hero" alt="" aspect="aspect-square" rounded="rounded-xl" />
                </Tile>
              </div>
            </ComponentSection>

            <ComponentSection
              id="cards"
              name="Cards"
              purpose="Content surfaces on the frosted glass — project, testimonial, and skill cards."
            >
              <div className={styles.cardBlock}>
                <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Project card</p>
                <div className={styles.projectCardWrap}>
                  <ProjectCard
                    id="zliide-app"
                    title="Zliide In-Store Ordering App"
                    description="Redesigned an in-store ordering app increasing physical fashion stores monthly store revenue."
                    tags={['Product Design', 'Design System']}
                  />
                </div>
              </div>
              <div className={styles.cardsPair}>
                <div>
                  <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Testimonial card</p>
                  <TestimonialCard
                    logo={null}
                    recommender="Morten Møgelmose"
                    title="CEO"
                    company="Zliide"
                    text="Simon is characterized by his positive energy and willingness to learn. He quickly found his place and contributed to the overall product. Simon has my full recommendation."
                  />
                </div>
                <div>
                  <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Skill card</p>
                  <SkillCard
                    title="Design Systems"
                    description="Shared components and tokens keep screens consistent, so teams ship faster and spend less time fixing drift."
                  />
                </div>
              </div>
              <div>
                <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Testimonial spotlight · front page (after savee.com)</p>
                <TestimonialSpotlight items={TESTIMONIALS} />
              </div>
              <div>
                <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Process timeline · About (line fills on scroll, reached steps' drawings turn to ink)</p>
                <ProcessTimeline
                  steps={[
                    { icon: 'understand', title: 'Understand', description: 'Interviews, support tickets and data show where the product stalls.' },
                    { icon: 'define', title: 'Define', description: 'One clear problem and a measure of success the team agrees on.' },
                    { icon: 'explore', title: 'Explore and prototype', description: 'Several directions, the strongest tested as clickable prototypes.' },
                  ]}
                />
              </div>
              <div>
                <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Project long text · label left, text in the right half, each word fills in as you scroll</p>
                {/* A still copy of the project-page scroll fill, caught part
                    way through: filled words, a soft 6-word edge, then the
                    quieter words still ahead. */}
                <div className={styles.fillDemo}>
                  <p className={styles.fillDemoLabel}>Problem</p>
                  <p className={styles.fillDemoBody}>
                    {'The existing ordering flow left shoppers stranded when an item was out of stock, sending revenue out the door.'
                      .split(' ')
                      .map((w, i) => (
                        <span key={i} className={styles.fillDemoWord} style={{ '--p': Math.min(1, Math.max(0, (10 - i) / 6)) }}>
                          {w}{' '}
                        </span>
                      ))}
                  </p>
                </div>
              </div>
              <div>
                <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Section progress · project pages, right edge (after lukebaffait.fr)</p>
                {/* A still copy of SectionProgress: the live one is fixed to
                    the screen and reads the page's sections. Here the second
                    section is half read. */}
                <div className={styles.progressDemo}>
                  <div className={styles.progressDemoBar}>
                    {[[2, 1], [1, 1], [4, 0.5], [1, 0], [3, 0]].map(([grow, p], i) => (
                      <span key={i} className={progress.segment} style={{ flexGrow: grow, cursor: 'default' }}>
                        <span className={progress.track}>
                          <span className={progress.fill} style={{ transform: `scaleY(${p})` }} />
                        </span>
                      </span>
                    ))}
                  </div>
                  <span className={`${progress.label} ${styles.progressDemoLabel}`} style={{ transform: 'translateY(88px) translateY(-50%)' }}>Solution</span>
                </div>
              </div>
            </ComponentSection>

            <ComponentSection
              id="data"
              name="Data display"
              purpose="KPIs, trends and sparklines — hand-rolled SVG, zero dependencies, driven entirely by the tokens."
              guidelines={[
                'Depth comes from the glass surface and whitespace — no borders.',
                'Draw-in motion snaps straight to the final state under reduced motion.',
              ]}
            >
              <div className={styles.dataStack}>
                <StatGrid>
                  <StatCard
                    label="Monthly revenue"
                    value={48230}
                    prefix="$"
                    delta={12.4}
                    deltaLabel="vs last month"
                    data={[12, 18, 15, 22, 28, 26, 34, 38, 42, 48]}
                    accent
                  />
                  <StatCard
                    label="Active users"
                    value={9120}
                    delta={4.1}
                    deltaLabel="vs last month"
                    data={[40, 42, 41, 45, 47, 46, 50, 53, 55, 58]}
                  />
                  <StatCard
                    label="Churn"
                    value={2.3}
                    decimals={1}
                    suffix="%"
                    delta={-0.6}
                    deltaLabel="vs last month"
                  />
                  <StatCard label="NPS" value={62} delta={8} deltaLabel="vs last quarter" />
                </StatGrid>

                <div className={`glass-panel ${styles.dataPanel}`}>
                  <p className={`type-overline text-color-tertiary ${styles.dataPanelLabel}`}>
                    Revenue · last 12 months
                  </p>
                  <TrendChart
                    data={[18, 22, 21, 27, 31, 29, 36, 35, 41, 46, 44, 52]}
                    labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                    format={(v) => `$${v}K`}
                    endLabel="$52K"
                    ariaLabel="Monthly revenue grew from $18K to $52K over the last 12 months"
                  />
                </div>

                <div className={styles.sparklineBlock}>
                  <p className={`type-overline text-color-tertiary ${styles.sparklineLabel}`}>
                    Sparkline
                  </p>
                  <Sparkline data={[8, 12, 10, 16, 14, 20, 18, 26, 30]} height={44} />
                </div>
              </div>
            </ComponentSection>
          </section>

          {/* Patterns — components composed. Systems thinking, not just parts: the
              signature glass card + cursor spotlight, and on-media chrome over a photo. */}
          <section>
            <ScrollAnimation>
              <SectionHeading id="patterns" overline="Patterns" title="Patterns">
                Where the pieces combine. A couple of signature compositions — proof the parts
                were built to work together, not just to sit in a grid.
              </SectionHeading>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className={styles.patternGrid}>
                <div className={styles.patternBlock}>
                  <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>Glass card · cursor spotlight</p>
                  <SpotlightCard>
                    <h3 className={`text-color-primary ${styles.patternCardTitle}`}>Frosted glass</h3>
                    <p className={`text-color-tertiary ${styles.patternCardBody}`}>
                      Move your cursor across this panel — a soft glow follows the pointer
                      (the useSpotlight hook + the global fx-spotlight, theme-aware). Depth from
                      light; never a hover lift.
                    </p>
                    <div className={styles.patternTagRow}>
                      <Badge variant="solid" size="sm">.glass-panel</Badge>
                      <Badge variant="solid" size="sm">useSpotlight</Badge>
                    </div>
                  </SpotlightCard>
                </div>

                <div className={styles.patternBlock}>
                  <p className={`font-mono text-color-tertiary ${styles.cardLabel}`}>On-media chrome</p>
                  <div className={styles.onMedia}>
                    <Media src="/projects/apple-home-app/images/hero" alt="" aspect="aspect-video" rounded="rounded-xl" />
                    <span className={styles.onMediaScrim} aria-hidden="true" />
                    <div className={styles.onMediaContent}>
                      <span className={styles.onMediaImpact}><strong>+38%</strong> revenue</span>
                      <h3 className={styles.onMediaTitle}>Text over imagery</h3>
                      <p className={styles.onMediaBody}>
                        Chrome over photos uses the on-media tokens, never theme glass — the card
                        scales on scroll, so there is no backdrop-filter to break.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </section>
        </div>
      </div>
    </>
  )
}

export default StyleGuide
