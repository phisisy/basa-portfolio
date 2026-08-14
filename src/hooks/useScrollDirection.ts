import { useRef, useState } from "react"
import { useMotionValueEvent, useScroll } from "framer-motion"

type UseScrollDirectionOptions = {
  /** Distance (px) the user must scroll past before hide/show logic kicks in. */
  revealThreshold?: number
  /** Minimum net scroll movement (px) before toggling, to filter out jitter. */
  sensitivity?: number
}

/**
 * Tracks scroll direction and returns whether an element (typically a fixed
 * navbar) should be hidden: true once the user scrolls down past
 * `revealThreshold`, false again once they scroll back up.
 */
export function useScrollDirection({
  revealThreshold = 80,
  sensitivity = 10,
}: UseScrollDirectionOptions = {}) {
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const lastScrollYRef = useRef(0)

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollYRef.current
    const diff = latest - previous

    if (latest < revealThreshold) {
      // Always show near the top of the page.
      setHidden(false)
      lastScrollYRef.current = latest
      return
    }

    if (diff > sensitivity) {
      // Scrolled down meaningfully — hide.
      setHidden(true)
      lastScrollYRef.current = latest
    } else if (diff < -sensitivity) {
      // Scrolled up meaningfully — show.
      setHidden(false)
      lastScrollYRef.current = latest
    }
    // Otherwise: movement was too small (jitter) — ignore, keep baseline.
  })

  return hidden
}
