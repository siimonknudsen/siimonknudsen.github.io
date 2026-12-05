/**
 * Consent + Microsoft Clarity loader.
 *
 * The ONE place that decides whether any analytics ever runs. Nothing here
 * fires until the visitor taps "Accept" in the cookie banner. On "Decline"
 * we store the choice and load nothing — no script, no cookies.
 *
 * ── How to turn analytics on ────────────────────────────────────────────────
 * 1. Go to https://clarity.microsoft.com → sign in (free) → "New project".
 * 2. Name it (e.g. "Simon Knudsen Portfolio"), set the site URL.
 * 3. Open Settings → Overview and copy the 10-character Project ID
 *    (looks like "abcd1efgh2").
 * 4. Paste it into CLARITY_PROJECT_ID below (or set VITE_CLARITY_ID in a .env
 *    file / the deploy workflow). That's it — recordings + heatmaps + stats
 *    will appear in the Clarity dashboard for anyone who accepts.
 *
 * The Project ID is NOT a secret (it ships in the page source for every
 * analytics tool), so it's safe to paste here directly.
 */

// Paste your Clarity Project ID here, or provide it via VITE_CLARITY_ID.
const CLARITY_PROJECT_ID =
  import.meta.env.VITE_CLARITY_ID || 'mcb5n1jwt7'

export const CONSENT_KEY = 'cookie-consent' // 'accepted' | 'declined'

// Analytics switch (Simon, 2026-12-06: "remove the cookies banner ... but
// save the design for now"). While false: no cookie banner, Clarity never
// loads, and the Privacy page and its footer link are hidden. The banner's
// design (Pentagram's card) stays in CookieConsent.* to switch back on.
export const ANALYTICS_ENABLED = false

/** Read the stored choice, or null if the visitor hasn't decided yet. */
export function getConsent() {
  if (typeof window === 'undefined') return null
  try {
    return localStorage.getItem(CONSENT_KEY)
  } catch {
    return null
  }
}

/** Persist the visitor's choice. */
export function setConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    /* storage blocked (private mode) — choice just won't persist */
  }
}

let clarityInjected = false

/**
 * Inject the Microsoft Clarity tag exactly once. Safe to call repeatedly.
 * No-ops (with a friendly note) until a Project ID is configured.
 */
export function loadClarity() {
  if (typeof window === 'undefined') return
  if (clarityInjected || window.clarity) return

  if (!CLARITY_PROJECT_ID) {
    console.info(
      '[consent] Visitor accepted analytics, but no Clarity Project ID is set yet. ' +
        'Add it in src/lib/consent.js (CLARITY_PROJECT_ID) to start tracking.'
    )
    return
  }

  clarityInjected = true

  // Standard Microsoft Clarity bootstrap snippet.
  ;(function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        ;(c[a].q = c[a].q || []).push(arguments)
      }
    t = l.createElement(r)
    t.async = 1
    t.src = 'https://www.clarity.ms/tag/' + i
    y = l.getElementsByTagName(r)[0]
    y.parentNode.insertBefore(t, y)
  })(window, document, 'clarity', 'script', CLARITY_PROJECT_ID)

  // Signal that the user has granted consent (Clarity's consent API).
  try {
    window.clarity('consent')
  } catch {
    /* clarity not ready yet — the queue above buffers the call */
  }
}

// The Privacy page's "Change cookie choice" button opens the banner again.
export const CONSENT_OPEN_EVENT = 'open-cookie-consent'

/** Forget the stored choice and show the banner again (Privacy page). */
export function reopenConsent() {
  try {
    localStorage.removeItem(CONSENT_KEY)
  } catch {
    /* storage blocked: the banner still opens */
  }
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))
}

/**
 * Taking consent back must be as easy as giving it (GDPR, 2026-12-06): tell
 * Clarity consent is gone (its consent API stops tracking and clears its
 * cookies) and remove its first-party cookies ourselves as well.
 */
export function withdrawClarity() {
  try {
    if (window.clarity) window.clarity('consent', false)
  } catch {
    /* clarity not loaded */
  }
  const host = window.location.hostname
  for (const name of ['_clck', '_clsk', 'CLID']) {
    document.cookie = `${name}=; Max-Age=0; path=/`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${host}`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`
  }
}

/** On app start: if the visitor previously accepted, resume tracking.
 * While analytics is parked, clean up instead. */
export function initConsent() {
  if (!ANALYTICS_ENABLED) {
    // Parked: clear what an earlier visit may have left (Clarity's cookies
    // and the stored choice). Cookie removal only, no network call.
    withdrawClarity()
    try {
      localStorage.removeItem(CONSENT_KEY)
    } catch {
      /* storage blocked: nothing stored */
    }
    return
  }
  if (getConsent() === 'accepted') loadClarity()
}
