import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from './buttons/Button'
import { AVATAR_SRC, onAvatarError } from '../lib/avatar'
import Location from './Location'
import ThemeToggle from './ThemeToggle'
import { allProjects, allArchiveProjects } from '../data/projects'
import styles from './Header.module.css'

/* ── Content powering the dropdowns ─────────────────────────────── */

const featuredProjects = allProjects.slice(0, 4)

// Floor for the shared dropdown panel width (px, incl. the 26px card chrome).
// Lifts the naturally-narrow About (~207) and Contact (~266) menus to a roomier,
// more confident size; Projects/Archive size to content above this.
const MIN_PANEL_WIDTH = 300

const aboutSections = [
  { label: 'About me', to: '/about#about-me' },
  { label: 'Companies', to: '/about#companies' },
  { label: 'Skills', to: '/about#skills' },
  { label: 'Testimonials', to: '/#testimonials' },
  { label: 'Pictures', to: '/about#pictures' },
]

/* ── Small building blocks ──────────────────────────────────────── */

function ProjectThumb({ id, alt, noMedia = false }) {
  // Menu rows render ~64px thumbs — fetch the dedicated ~10 KB thumb.webp, not
  // the full 2000px hero (which cost ~1.9 MB per Archive-menu open). Falls back
  // to the hero once for any project without a generated thumb; `noMedia` skips
  // the request entirely for projects that have no imagery.
  const candidates = [
    `/projects/${id}/images/thumb.webp`,
    `/projects/${id}/images/hero.webp`,
  ]
  const [srcIndex, setSrcIndex] = useState(0)
  const [failed, setFailed] = useState(false)
  return (
    <span className={`bg-surface-color-tertiary ${styles.thumb}`}>
      {!noMedia && !failed && (
        <img
          src={candidates[srcIndex]}
          alt={alt}
          loading="lazy"
          className={styles.thumbImg}
          onError={() =>
            srcIndex < candidates.length - 1
              ? setSrcIndex(srcIndex + 1)
              : setFailed(true)
          }
        />
      )}
    </span>
  )
}

function MenuLabel({ children }) {
  return (
    <div className={`text-color-tertiary ${styles.menuLabel}`}>
      {children}
    </div>
  )
}

function WorkRow({ id, title, subtitle, onNavigate, noMedia }) {
  return (
    <Link
      to={`/project/${id}`}
      onClick={onNavigate}
      className={`glass-item ${styles.workRow}`}
    >
      <ProjectThumb id={id} alt={title} noMedia={noMedia} />
      <span className={styles.workMeta}>
        <span className={`text-color-primary ${styles.workTitle}`}>
          {title}
        </span>
        <span className={`text-color-tertiary ${styles.workSubtitle}`}>{subtitle}</span>
      </span>
      <span className={styles.workChevron} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  )
}

/* "View all" link at the foot of the Projects / Archive dropdowns, styled
   like seed.com's "Shop All Products": plain white text with an underline,
   the arrow outside it, at the bottom right (Simon, 2026-12-02). */
function SeeAllLink({ to, onClick, children }) {
  return (
    <Link to={to} onClick={onClick} className={`text-color-primary ${styles.seeAll}`}>
      <span className={styles.seeAllText}>{children}</span>
      <span className={styles.seeAllArrow} aria-hidden="true">→</span>
    </Link>
  )
}

function Chevron({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M3 4.5 6 7.5 9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ── Dropdown bodies ────────────────────────────────────────────── */

function ProjectsMenu({ onNavigate }) {
  return (
    <>
      <div className={styles.workGrid}>
        {featuredProjects.map((p) => (
          <WorkRow
            key={p.id}
            id={p.id}
            title={p.title}
            subtitle={p.summary ?? p.description}
            onNavigate={onNavigate}
          />
        ))}
      </div>
      <div className={`border-t border-glass ${styles.menuFooterSingle}`}>
        <SeeAllLink to="/" onClick={onNavigate}>View all projects</SeeAllLink>
      </div>
    </>
  )
}

/* Scroll cues for the Archive list: each edge's fade is as tall as the
   distance left to scroll that way, up to 120px (CSS reads the two vars). */
const FADE_MAX = 72 // shorter than before (120) now the list is only 3 rows tall
function fadeByScroll(el) {
  if (!el) return
  const below = el.scrollHeight - el.clientHeight - el.scrollTop
  el.style.setProperty('--less-fade', `${Math.min(Math.max(el.scrollTop, 0), FADE_MAX)}px`)
  el.style.setProperty('--more-fade', `${Math.min(Math.max(below, 0), FADE_MAX)}px`)
}

// Re-measure when the list resizes too (it grows with the card's open
// animation and with the window), not only on scroll. React 19 ref cleanup.
function watchFades(el) {
  if (!el) return
  fadeByScroll(el)
  const ro = new ResizeObserver(() => fadeByScroll(el))
  ro.observe(el)
  if (el.firstElementChild) ro.observe(el.firstElementChild)
  return () => ro.disconnect()
}

function ArchiveMenu({ onNavigate }) {
  return (
    <>
      <div
        className={`${styles.workGrid} ${styles.workGridScroll}`}
        ref={watchFades}
        onScroll={(e) => fadeByScroll(e.currentTarget)}
      >
        {allArchiveProjects.map((p) => (
          <WorkRow
            key={p.id}
            id={p.id}
            title={p.title}
            subtitle={p.summary ?? p.description}
            onNavigate={onNavigate}
            noMedia={p.noMedia}
          />
        ))}
      </div>
      <div className={`border-t border-glass ${styles.menuFooter}`}>
        <SeeAllLink to="/archive" onClick={onNavigate}>View full archive</SeeAllLink>
      </div>
    </>
  )
}

function AboutMenu({ onNavigate }) {
  return (
    <>
      <div className={styles.aboutHeader}>
        <span className={`bg-surface-color-tertiary ${styles.aboutAvatar}`}>
          <img
            src={AVATAR_SRC}
                  onError={onAvatarError}
            alt="Simon Knudsen"
            className={styles.avatarImg}
          />
        </span>
        <span className={styles.aboutName}>
          <span className={`text-color-primary ${styles.aboutNameTitle}`}>Simon Knudsen</span>
          <span className={`text-color-tertiary ${styles.aboutNameSub}`}>
            Product Designer
          </span>
        </span>
      </div>
      <div className={`border-t border-glass ${styles.aboutList}`}>
        {aboutSections.map((s) => (
          <Button
            key={s.to}
            as={Link}
            to={s.to}
            onClick={onNavigate}
            variant="ghost"
            size="sm"
            fullWidth
            iconRight={<Chevron className={styles.aboutChevron} />}
            className={styles.aboutItemBtn}
          >
            {s.label}
          </Button>
        ))}
      </div>
      <div className={`border-t border-glass ${styles.menuFooterSingle}`}>
        <Button
          as={Link}
          to="/about"
          onClick={onNavigate}
          variant="ghost"
          size="sm"
          iconRight={<span aria-hidden="true">→</span>}
          className={styles.footerCta}
        >
          Read full story
        </Button>
      </div>
    </>
  )
}

function ContactMenu({ onNavigate, active }) {
  // Live local time, matching the header Location component ("HH:MM", 24h).
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    // Only tick while the panel is actually open — the body stays mounted
    // (CSS-hidden) after close, so an always-on interval would re-render the
    // menu every second forever in the background.
    if (!active) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional one-shot refresh when the panel opens
    setNow(new Date()) // refresh immediately on open
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [active])
  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  return (
    <>
      {/* No "Contact me" header (Simon, 2026-12-02): the rows say it. */}
      <div className={styles.contactList}>
        <a
          href="mailto:simonoverlund@hotmail.com"
          onClick={onNavigate}
          className={`glass-item ${styles.contactItem}`}
        >
          <span className={`bg-surface-color-tertiary ${styles.contactIcon}`}>
            <svg className={`text-color-primary ${styles.contactIconSvg}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <span className={styles.contactMeta}>
            <span className={`text-color-primary ${styles.contactMetaTitle}`}>Email me</span>
            <span className={`text-color-tertiary ${styles.contactMetaSub}`}>
              simonoverlund@hotmail.com
            </span>
          </span>
        </a>
        <a
          href="https://www.linkedin.com/in/simon-knudsen/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className={`glass-item ${styles.contactItem}`}
        >
          <span className={`bg-surface-color-tertiary ${styles.contactIcon}`}>
            <svg className={`text-color-primary ${styles.contactIconSvg}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z" />
            </svg>
          </span>
          <span className={styles.contactMeta}>
            <span className={`text-color-primary ${styles.contactMetaTitle}`}>LinkedIn</span>
            <span className={`text-color-tertiary ${styles.contactMetaSub}`}>
              in/simon-knudsen
            </span>
          </span>
        </a>
      </div>
      <div className={`border-t border-glass text-color-tertiary ${styles.contactStatus}`}>
        <span className={styles.statusDot} />
        Aarhus, Denmark · {time}
      </div>
    </>
  )
}

const MENU_BODIES = {
  projects: ProjectsMenu,
  archive: ArchiveMenu,
  about: AboutMenu,
  contact: ContactMenu,
}

/* ── Header ─────────────────────────────────────────────────────── */

function Header() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  // Which mobile accordion section is expanded (null = all collapsed).
  const [mobileOpen, setMobileOpen] = useState(null)
  const [open, setOpen] = useState(false)
  const [menuKey, setMenuKey] = useState(null)
  const [panelLeft, setPanelLeft] = useState(0)

  const wrapperRef = useRef(null)

  // Is the bar over the hero photo ([data-nav-media])? There the light 20%
  // glass looks good; over a plain white page its white text lacks contrast,
  // so light mode uses a stronger tint everywhere else (Simon, 2026-12-02).
  // The hero announces itself with a 'nav-media' event (it mounts later).
  const barRef = useRef(null)
  const [overMedia, setOverMedia] = useState(false)
  useEffect(() => {
    const check = () => {
      const media = document.querySelector('[data-nav-media]')
      const bar = barRef.current
      if (!media || !bar) return setOverMedia(false)
      // Switch where the clear photo ends (the top of the hero's bottom fade),
      // not halfway through the fade (Simon, 2026-12-02).
      const fade = parseFloat(getComputedStyle(media).getPropertyValue('--fade-h')) || 0
      setOverMedia(media.getBoundingClientRect().bottom - fade > bar.getBoundingClientRect().bottom)
    }
    const first = setTimeout(check, 0)
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    window.addEventListener('nav-media', check)
    return () => {
      clearTimeout(first)
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
      window.removeEventListener('nav-media', check)
    }
  }, [location.pathname])

  const triggerRefs = useRef({})
  const closeTimer = useRef(null)
  // Measures the (content-sized) panel so we can clamp it on-screen after open.
  const panelRef = useRef(null)
  // The intrinsically-sized menu body + the glass card, measured to drive the
  // panel's animated px width (see the width layout effect below).
  const menuContentRef = useRef(null)
  const panelCardRef = useRef(null)

  const isActive = (path) => location.pathname === path
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setMobileOpen(null)
  }

  const openMenu = (key) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setPanelLeft(0) // full-width panel, always from the bar's left edge
    setMenuKey(key)
    setOpen(true)
  }
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    // Generous delay so moving the cursor across the gap between triggers
    // doesn't close the panel — it stays open and slides to the next menu.
    closeTimer.current = setTimeout(() => setOpen(false), 260)
  }
  const closeNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(false)
  }

  // Pin an explicit px width on the panel so it can TRANSITION between menu sizes
  // (intrinsic `max-content` can't be animated, which is why the width used to
  // snap). We measure the intrinsically-sized menu body (`menuContent`, which
  // ignores the card's %-width so its `offsetWidth` is the true natural width),
  // add the card's chrome, clamp to [MIN_PANEL_WIDTH, max-width], and write the
  // px onto the panel. The card fills that px via `width:100%`, so the frosted
  // surface glides. Width is set imperatively (React never manages
  // `panel.style.width`), so it survives re-renders and the transition baseline
  // stays the previously-painted px → old→new glides smoothly.
  useLayoutEffect(() => {
    const panel = panelRef.current
    const content = menuContentRef.current
    const card = panelCardRef.current
    if (!open || !menuKey || !panel || !content || !card) return
    // Full width of the nav bar on desktop (Simon, 2026-12-02): every menu
    // spans the bar from its left edge (left is set to 0 in openMenu), so the
    // content can use larger imagery and type.
    const target = wrapperRef.current ? wrapperRef.current.offsetWidth : MIN_PANEL_WIDTH
    panel.style.width = `${target}px`
    // Height morph (Simon, 2026-12-02): the card grows open from the bar and
    // glides between menu heights. Measure the new menu's natural height
    // (auto, still capped by the card's max-height), put the old height back,
    // then set the new px so the CSS height transition runs old → new. All
    // before paint, so the auto measure never shows.
    // Start from the card's current height while any of it still shows (a
    // menu switch, or a re-hover mid-close), from 0 on a fresh open.
    const visible = parseFloat(getComputedStyle(card).opacity) > 0.01
    const from = visible ? card.offsetHeight : 0
    card.style.height = 'auto'
    const to = card.offsetHeight
    card.style.height = `${from}px`
    void card.offsetHeight
    card.style.height = `${to}px`
  }, [open, menuKey])

  // Re-measure once web fonts have loaded (a font swap can re-wrap lines and
  // change the menu's height), but only after the open/switch animation has
  // finished: measuring mid-animation would pin the card at a half-grown
  // height (that was the "Archive shows two rows" bug).
  useEffect(() => {
    const card = panelCardRef.current
    if (!open || !card) return
    let cancelled = false
    const remeasure = () => {
      if (cancelled) return
      const current = card.style.height
      card.style.height = 'auto'
      const next = `${card.offsetHeight}px`
      card.style.height = current
      if (next !== current) {
        void card.offsetHeight
        card.style.height = next
      }
    }
    const afterAnimation = () => {
      const running = card.getAnimations().some((a) => a.transitionProperty === 'height')
      if (!running) return remeasure()
      card.addEventListener('transitionend', function done(e) {
        if (e.propertyName !== 'height') return
        card.removeEventListener('transitionend', done)
        remeasure()
      })
    }
    document.fonts.ready.then(afterAnimation)
    return () => { cancelled = true }
  }, [open, menuKey])


  // Keep the panel anchored if the window resizes while open. rAF-coalesced:
  // resize fires in bursts (window drags, iOS URL-bar collapse mid-scroll),
  // one layout read + state set per frame is plenty.
  useEffect(() => {
    let raf = 0
    const onResize = () => {
      if (!open || !menuKey) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (panelRef.current && wrapperRef.current) {
          panelRef.current.style.width = `${wrapperRef.current.offsetWidth}px`
        }
        const card = panelCardRef.current
        if (card) {
          card.style.height = 'auto'
          card.style.height = `${card.offsetHeight}px`
        }
      })
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [open, menuKey])

  useEffect(() => () => closeTimer.current && clearTimeout(closeTimer.current), [])

  // Mobile menu: lock body scroll while open and close on Escape.
  useEffect(() => {
    if (!isMobileMenuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setIsMobileMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [isMobileMenuOpen])

  const navItems = [
    { key: 'projects', label: 'Projects', to: '/', active: isActive('/') },
    { key: 'archive', label: 'Archive', to: '/archive', active: isActive('/archive') },
    { key: 'about', label: 'About', to: '/about', active: isActive('/about') },
    // Contact has no page of its own — the trigger only opens the dropdown
    // (Email · LinkedIn). No `to` → rendered as a <button>, not a <Link>.
    { key: 'contact', label: 'Contact', active: open && menuKey === 'contact' },
  ]

  // The sliding pill is the ONLY background highlight — the trigger itself has
  // no hover/active background box (no `glass-item`), it only changes its TEXT
  // colour (active/open → primary, otherwise secondary).
  const triggerClass = (active, isOpen) =>
    `${styles.trigger} ${
      active || isOpen
        ? 'text-color-primary'
        : 'text-color-tertiary hover:text-color-primary'
    }`

  const ActiveBody = menuKey ? MENU_BODIES[menuKey] : null

  return (
    <>
      <header
        className={styles.header}
        onKeyDown={(e) => e.key === 'Escape' && closeNow()}
      >
        <div ref={wrapperRef} className={styles.wrapper} data-over-media={overMedia || undefined}>
          {/* The single glass bar */}
          <div ref={barRef} className={`glass ${styles.bar}`}>
            {/* Left — brand (links home) */}
            <Link to="/" className={`focus-ring ${styles.brand}`} aria-label="Simon Knudsen — home">
              <span className={`bg-surface-color-tertiary ${styles.brandAvatar}`}>
                <img
                  src={AVATAR_SRC}
                  onError={onAvatarError}
                  alt="Simon Knudsen"
                  className={styles.avatarImg}
                />
              </span>
              <span className={styles.brandText}>
                <span className={`text-color-primary ${styles.brandName}`}>
                  Simon Knudsen
                </span>
                <span className={`text-color-tertiary ${styles.brandRole}`}>
                  Product Designer
                </span>
              </span>
            </Link>

            {/* Center — nav triggers (absolutely centred in the bar). Triggers
                are text-only: colour shifts secondary→primary on hover/active,
                no background pill or border. Close is scheduled on leaving the
                whole nav region (not each button) so moving across the gaps
                keeps the menu open. */}
            <div
              className={styles.nav}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              {navItems.map((item) => {
                const isOpenItem = open && menuKey === item.key
                const shared = {
                  ref: (el) => (triggerRefs.current[item.key] = el),
                  onMouseEnter: () => openMenu(item.key),
                  onFocus: () => openMenu(item.key),
                  onBlur: scheduleClose,
                  className: triggerClass(item.active, isOpenItem),
                  'aria-haspopup': 'true',
                  'aria-expanded': isOpenItem,
                  'aria-current': item.active ? 'page' : undefined,
                }
                const rollLabel = (
                  <span className={styles.roll}>
                    <span className={styles.rollText}>{item.label}</span>
                    <span className={styles.rollText} aria-hidden="true">
                      {item.label}
                    </span>
                  </span>
                )
                return item.onClick ? (
                  <a key={item.key} href={item.to} onClick={item.onClick} {...shared}>
                    {rollLabel}
                  </a>
                ) : item.to ? (
                  <Link key={item.key} to={item.to} {...shared}>
                    {rollLabel}
                  </Link>
                ) : (
                  // Trigger-only (Contact) — opens the dropdown, never navigates.
                  <button key={item.key} type="button" onClick={() => openMenu(item.key)} {...shared}>
                    {rollLabel}
                  </button>
                )
              })}
            </div>

            {/* Right — utilities */}
            <div className={styles.utils}>
              <div className={styles.locationDesktop}>
                <Location small />
              </div>
              <span
                className={styles.divider}
                aria-hidden="true"
              />
              {/* Light/dark switch: tablet and desktop only (Simon, 2026-12-02);
                  phones stay in the default dark theme. */}
              <div className={styles.themeDesktop}>
                <ThemeToggle />
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`glass-item text-color-tertiary hover:text-color-primary ${styles.menuButton}`}
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                <svg
                  className={styles.menuButtonSvg}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMobileMenuOpen ? (
                    <path d="M6 18 18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Shared dropdown panel — a sibling of the bar (NOT nested inside a
              blurred element) so its own backdrop-filter blurs the page behind it. */}
          <div
            ref={panelRef}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            onFocus={cancelClose}
            onBlur={scheduleClose}
            style={{ left: `${panelLeft}px` }}
            className={`${styles.panel} ${open ? styles.panelOpen : styles.panelClosed}`}
          >
            <div className={styles.panelInner}>
              <div
                ref={panelCardRef}
                className={`glass-panel ${styles.panelCard}`}
              >
                {/* Keyed by menuKey so switching menus cross-fades + re-runs
                    the staggered item reveal. */}
                {ActiveBody && (
                  <div key={menuKey} ref={menuContentRef} className={styles.menuContent}>
                    <ActiveBody onNavigate={closeNow} active={open} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <>
          <div className={`bg-scrim ${styles.scrim}`} onClick={closeMobileMenu} />
          <div className={`glass-panel ${styles.mobileMenu}`}>
            <nav className={styles.mobileNav}>
              {navItems.map((item) => {
                // Projects / Archive / About / Contact → accordion that reveals
                // the same cards/rows as the desktop dropdown for that key.
                const Body = MENU_BODIES[item.key]
                const expanded = mobileOpen === item.key
                return (
                  <div key={item.key} className={styles.mobileSection}>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(expanded ? null : item.key)}
                      aria-expanded={expanded}
                      className={`glass-item ${styles.mobileItem} ${styles.mobileAccordionHeader} ${
                        item.active || expanded ? 'text-color-primary' : 'text-color-tertiary'
                      }`}
                    >
                      {item.label}
                      <Chevron
                        className={`${styles.mobileChevron} ${expanded ? styles.mobileChevronOpen : ''}`}
                      />
                    </button>
                    <div
                      className={`${styles.mobilePanel} ${expanded ? styles.mobilePanelOpen : ''}`}
                    >
                      <div className={styles.mobilePanelInner}>
                        <div className={styles.mobilePanelBody}>
                          <Body onNavigate={closeMobileMenu} />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
              <div className={`border-t border-glass ${styles.mobileLocation}`}>
                <Location />
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  )
}

export default Header
