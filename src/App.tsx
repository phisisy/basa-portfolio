import { useEffect } from "react"
import Lenis from "lenis"
import { Navbar } from "./components/layout/Navbar"
import { Footer } from "./components/layout/Footer"
import { Cursor } from "./components/ui/Cursor"
import { Home } from "./pages/Home"
import { ProjectsPage } from "./pages/ProjectsPage"
import { ProjectDetailPage } from "./pages/ProjectDetailPage"
import { NotFound } from "./pages/NotFound"
import { usePathname } from "./lib/router"

function Router() {
  const pathname = usePathname()

  // After navigating to a route that includes a same-page hash (e.g. the
  // navbar sending "About" -> "/#about" from a non-home page), scroll the
  // target section into view once it's mounted.
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return
    const id = window.location.hash.slice(1)
    const el = document.getElementById(id)
    if (el) {
      // Let the Home page's sections mount first.
      requestAnimationFrame(() => el.scrollIntoView({ behavior: "auto" }))
    }
  }, [pathname])

  if (pathname === "/projects") return <ProjectsPage />

  const projectSlugMatch = pathname.match(/^\/projects\/([^/]+)\/?$/)
  if (projectSlugMatch) return <ProjectDetailPage slug={projectSlugMatch[1]} />

  if (pathname === "/" || pathname === "") return <Home />

  return <NotFound />
}

export default function App() {
  // Initialize Lenis for Smooth Scrolling
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="selection:bg-accent selection:text-white bg-background text-foreground font-sans">
      <Cursor />
      <Navbar />
      <main>
        <Router />
      </main>
      <Footer />
    </div>
  )
}
