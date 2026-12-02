import { useEffect, useRef, lazy, Suspense } from 'react'
import { createPortal } from 'react-dom'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { LazyMotion } from 'motion/react'
import Home from './pages/Home'
import { markPageNav } from './lib/pageNav'
// Non-landing routes are code-split: each becomes its own chunk loaded on first
// visit, so the heavy internal pages (StyleGuide/MotionLab) no longer ship in
// the initial bundle. Home stays eager (it's the landing page). The global
// header/footer remain mounted during navigation, so a null Suspense
// fallback is seamless (no layout flash).
// Each route chunk's import is a NAMED function so it can be both lazy-rendered
// AND prefetched on idle (see the warm-cache effect in App). Prefetching after
// first paint makes later navigations instant — the chunk is already cached —
// for a little idle bandwidth up front (Simon's "longer first load, snappier
// after" ask). The browser caches the content-hashed chunks across visits too.
const importProjectPage = () => import('./pages/ProjectPage')
const importArchive = () => import('./pages/Archive')
const importAbout = () => import('./pages/About')
const importStyleGuide = () => import('./pages/StyleGuide')
const importMotionLab = () => import('./pages/MotionLab')
const importHeroLab = () => import('./pages/HeroLab')
const importHomeLab = () => import('./pages/HomeLab')
const importNotFound = () => import('./pages/NotFound')

const ProjectPage = lazy(importProjectPage)
const Archive = lazy(importArchive)
const About = lazy(importAbout)
const StyleGuide = lazy(importStyleGuide)
const MotionLab = lazy(importMotionLab)
const HeroLab = lazy(importHeroLab)
const HomeLab = lazy(importHomeLab)
const NotFound = lazy(importNotFound)

// The routes a visitor is most likely to reach (nav + footer + project cards),
// prefetched on idle. (MotionLab / NotFound are rare — left on
// demand so the idle warm-up stays lean.)
const PREFETCH_IMPORTS = [
  importArchive,
  importAbout,
  importProjectPage,
  importStyleGuide,
]

// Lazily pull in Motion's animation feature set so it stays out of the initial
// bundle (the `m` components stay tiny until this resolves).
const loadMotionFeatures = () => import('./lib/motionFeatures').then((m) => m.default)
import Header from './components/Header'
import Footer from './components/Footer'
import IntroLoader from './components/IntroLoader'
import CookieConsent from './components/CookieConsent'
import ScrollToTop from './components/animations/ScrollToTop'
import { initConsent } from './lib/consent'
import styles from './App.module.css'

// Document titles for the static routes (project pages set their own).
const ROUTE_TITLES = {
  '/': null, // site default
  '/archive': 'Archive',
  '/about': 'About',
  '/style-guide': 'Design System',
  '/design-system': 'Design System',
}

// Keyed by pathname so the gentle fade-in (.page-enter) re-runs on each navigation.
function AnimatedRoutes() {
  const location = useLocation()
  // Skip the curtain wipe on the very first paint, and play it ONLY on a real
  // pathname change. RULE: a same-page anchor link (e.g. the hero "View projects"
  // → #projects, or an About-menu item while already on /about) must NOT trigger
  // the page-switch animation — it should just smooth-scroll to the anchor
  // (handled by ScrollToTop). So we compare against the previous PATHNAME and
  // ignore hash-only changes.
  const firstRender = useRef(true)
  const prevPathname = useRef(location.pathname)

  // Keep the tab title meaningful per route (ProjectPage overrides via usePageTitle).
  useEffect(() => {
    if (location.pathname in ROUTE_TITLES) {
      const t = ROUTE_TITLES[location.pathname]
      document.title = t ? `${t} · Simon Knudsen` : 'Simon Knudsen | Product Designer Portfolio'
    }
  }, [location.pathname])

  // Play the wipe only when the PATHNAME actually changed (a real route switch) —
  // not on the first paint, and not on hash-only navigation (same-page anchors).
  // Reading the refs during render is intentional and deterministic here; the
  // effect below re-syncs them after commit (deps include hash so prevPathname
  // stays current even across hash-only navigations).
  // eslint-disable-next-line react-hooks/refs
  const playWipe = !firstRender.current && location.pathname !== prevPathname.current
  // Tell the page that's about to render whether it came in under the wipe,
  // so its own entrance waits for the curtain (lib/pageNav.js).
  // eslint-disable-next-line react-hooks/refs
  markPageNav(playWipe)
  useEffect(() => {
    firstRender.current = false
    prevPathname.current = location.pathname
  }, [location.pathname, location.hash])

  return (
    <>
      {/* Curtain wipe — keyed by pathname so it remounts and replays on
          every navigation. Sweeps up over the viewport, then off the top.
          Portaled to <body> so its z-index (1500) competes at the ROOT stacking
          context — otherwise it's trapped inside <main> (a z-index:1 context, so
          the mesh can sit at -1) and the later-in-DOM Footer (z-index:1) paints
          over it during the transition. */}
      {/* playWipe is derived from the render-time ref read justified above. */}
      {/* eslint-disable-next-line react-hooks/refs */}
      {playWipe && createPortal(
        <div key={location.pathname} className={styles.wipe} aria-hidden="true" />,
        document.body
      )}
      {/* eslint-disable-next-line react-hooks/refs */}
      <div key={location.pathname} className={`${styles.pageShell} ${playWipe ? 'page-enter-nav' : 'page-enter'}`}>
      <Suspense fallback={null}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/about" element={<About />} />
        <Route path="/style-guide" element={<StyleGuide />} />
        <Route path="/design-system" element={<StyleGuide />} />
        <Route path="/motion-lab" element={<MotionLab />} />
        <Route path="/hero-lab" element={<HeroLab />} />
        <Route path="/home-lab" element={<HomeLab />} />
        <Route path="/project/:id" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
      </div>
    </>
  )
}

function App() {
  // If the visitor accepted analytics on a previous visit, resume Clarity.
  useEffect(() => {
    initConsent()
  }, [])

  // Warm the cache: prefetch the likely-next route chunks once the browser is
  // idle after first paint, so page-to-page navigation is instant (no per-page
  // chunk fetch). Idle + cancellable, so it never competes with the initial
  // render or first interaction.
  useEffect(() => {
    const warm = () => PREFETCH_IMPORTS.forEach((load) => load().catch(() => {}))
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warm, { timeout: 3000 })
      return () => window.cancelIdleCallback?.(id)
    }
    const id = window.setTimeout(warm, 1800)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <Router basename={import.meta.env.BASE_URL}>
      {/* Skip link — first focusable element, for keyboard / screen-reader users */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      {/* Single app shell: persistent chrome (Header/Footer) wraps the routed
          content. The nav no longer re-mounts on navigation, and there is one
          real <main> landmark + skip-link target for the whole site. */}
      <div className={`${styles.shell} bg-surface-color-primary text-color-primary`}>
        <Header />
        <main id="main-content" tabIndex={-1} className={styles.main}>
          {/* The site's single background: a soft warm mesh that glass actually
              frosts. It MUST live in normal flow (not a `position: fixed` layer)
              because `backdrop-filter` cannot sample a fixed layer — that was the
              old shader's core problem (GLASS §8 "fixed-background trap"). So this
              sits as the FIRST child of <main>, sticky-pinned to the viewport
              (feels fixed on scroll, yet IS sampleable), carrying soft warm radial
              blobs (medium-frequency = frosts beautifully) and NO grid lines (a
              frosted grid was explicitly rejected, GLASS §8). Static by design:
              re-blurring an animating backdrop every scroll frame behind ~20 live
              glass surfaces is the main jank source, so it's pure CSS with only an
              optional slow GPU-cheap transform drift. */}
          <div className={styles.meshBackdrop} aria-hidden="true" />
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
      {/* Global film-grain — filmic depth over the flat-digital surfaces */}
      <div className="grain" aria-hidden="true" />
      {/* First-load intro loader — wordmark + filling line, once per session */}
      <IntroLoader />
      {/* Cookie consent — gates Microsoft Clarity (nothing loads until Accept) */}
      <CookieConsent />
    </Router>
    </LazyMotion>
  )
}

export default App
