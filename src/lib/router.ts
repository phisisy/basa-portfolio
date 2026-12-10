import { useEffect, useState } from "react"

// A tiny History-API router. One extra route (/projects/:slug) doesn't justify pulling in react-router —
// this covers push/pop navigation and nothing else.
export function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  return pathname
}

/** Navigate to a new path, pushing a history entry, then scroll to top. */
export function navigate(path: string) {
  if (path === window.location.pathname) return
  window.history.pushState({}, "", path)
  window.dispatchEvent(new PopStateEvent("popstate"))
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
}
