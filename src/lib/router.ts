import { useCallback, useEffect, useState } from "react"

// A tiny History-API router. Two extra routes (/projects and
// /projects/:slug) don't justify pulling in react-router as a dependency —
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

/**
 * Handles a nav click that may be a same-page anchor (e.g. "#work") or a
 * route (e.g. "/projects"). If it's an anchor and we're not on the home
 * page, routes home first and lets the browser resolve the hash on load.
 */
export function useSmartLink() {
  const pathname = usePathname()

  return useCallback(
    (href: string, e: React.MouseEvent) => {
      if (href.startsWith("/")) {
        e.preventDefault()
        navigate(href)
        return
      }
      // href is an in-page anchor like "#work"
      if (pathname !== "/") {
        e.preventDefault()
        window.history.pushState({}, "", `/${href}`)
        window.dispatchEvent(new PopStateEvent("popstate"))
      }
      // else: let the browser handle the anchor scroll natively
    },
    [pathname],
  )
}
