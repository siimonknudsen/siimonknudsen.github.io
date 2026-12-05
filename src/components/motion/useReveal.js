import { useEffect, useRef, useState } from 'react'

/**
 * useReveal — IntersectionObserver hook for scroll-reveal.
 * Returns { ref, isVisible }; attach ref to the element and toggle the
 * `.is-visible` class (or drive any animation) off isVisible.
 * `once` (default true) reveals a single time and disconnects.
 */
// Trigger line: the observer's box is shrunk 15% at the bottom, so an element
// reveals as soon as ANY of it crosses 85% of the viewport height (threshold
// 0): Apple's "t - 85vh" line (Simon, 2026-12-06; was 90%).
// It used to be a 28% inset + a 10%-of-element threshold, which on a tall card
// meant it had to be a third of the way up the screen before it moved.
export default function useReveal({
  threshold = 0,
  rootMargin = '0px 0px -15% 0px',
  once = true,
} = {}) {
  const ref = useRef(null)
  const [isVisible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      // Intentional one-time fallback: with no IntersectionObserver we reveal
      // immediately. Runs once, not a render-loop trigger.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true) // no IO support → show immediately
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) io.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold, rootMargin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin, once])

  return { ref, isVisible }
}
