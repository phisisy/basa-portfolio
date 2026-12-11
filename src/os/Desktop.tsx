import { useCallback, useEffect, useReducer, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  TbBrandGithub, TbBrandUbuntu, TbChevronDown, TbFolder, TbGridDots, TbMail, TbTerminal2,
} from "react-icons/tb"
import { projects, profile, SOCIAL } from "../data"
import { navigate, usePathname } from "../lib/router"
import { APPS, AppIcon, ICON_CREDIT, appById, appGridIcon } from "./apps"
import { projectSlugFrom } from "./apps/Projects"
import { focusedId, windowsReducer, type AppId } from "./windows"
import { Window } from "./Window"
import { Neofetch } from "./Neofetch"
import { formatDay, formatTime, useClock } from "./useClock"

const SHORTCUTS = ["about", "projects", "skills", "contact"] as const

export const isKnownPath = (pathname: string) => {
  const slug = projectSlugFrom(pathname)
  return pathname === "/" || pathname === "" || /^\/projects\/?$/.test(pathname) ||
    projects.some((project) => project.slug === slug)
}

export const Desktop = () => {
  const pathname = usePathname()
  const now = useClock()
  const reducedMotion = useReducedMotion()
  const workspace = useRef<HTMLDivElement>(null)
  const activitiesButton = useRef<HTMLButtonElement>(null)
  const overviewFirstApp = useRef<HTMLButtonElement>(null)
  const dock = useRef<HTMLElement>(null)
  const statusMenu = useRef<HTMLDetailsElement>(null)
  // Start with a clean desktop so visitors choose what to open. A shared /projects/:slug
  // link is the exception: whoever clicked it asked to see that project.
  const [wins, dispatch] = useReducer(windowsReducer, pathname, (path) =>
    isKnownPath(path) && path.startsWith("/projects") ? windowsReducer([], { type: "open", id: "projects" }) : [],
  )
  const [overview, setOverview] = useState(false)
  const top = focusedId(wins)

  // Where the last launch came from (the icon clicked), so the window can unfold out of it.
  const launchedFrom = useRef<{ id: AppId; rect: DOMRect } | null>(null)

  const open = useCallback((id: AppId, from?: Element) => {
    launchedFrom.current = from ? { id, rect: from.getBoundingClientRect() } : null
    dispatch({ type: "open", id })
    setOverview(false)
    // Opening another app closes Projects, so drop a /projects/:slug URL with it.
    if (id !== "projects" && pathname.startsWith("/projects")) navigate("/")
  }, [pathname])

  const closeOverview = useCallback(() => {
    setOverview(false)
    activitiesButton.current?.focus()
  }, [])

  const minimize = (id: AppId) => {
    dispatch({ type: "minimize", id })
    dock.current?.querySelector<HTMLButtonElement>(`[data-app="${id}"]`)?.focus()
  }

  const close = useCallback((id: AppId) => {
    dispatch({ type: "close", id })
    if (id === "projects" && pathname.startsWith("/projects")) navigate("/")
    dock.current?.querySelector<HTMLButtonElement>(`[data-app="${id}"]`)?.focus()
  }, [pathname])

  useEffect(() => {
    if (isKnownPath(pathname) && pathname.startsWith("/projects")) {
      dispatch({ type: "open", id: "projects" })
    }
  }, [pathname])

  useEffect(() => {
    if (overview) overviewFirstApp.current?.focus()
  }, [overview])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key !== "Escape") return
      const status = statusMenu.current
      if (status?.open) {
        status.open = false
        status.querySelector("summary")?.focus()
        return
      }
      if (overview) return closeOverview()
      if (document.querySelector(":modal")) return
      if (top) close(top)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [overview, top, close, closeOverview])

  return (
    <div className="desktop wallpaper">
      <header className="system-bar">
        <div className="system-start">
          <button ref={activitiesButton} type="button" className="system-activities" onClick={() => overview ? closeOverview() : setOverview(true)} aria-expanded={overview} aria-controls="activities-overview">
            <TbBrandUbuntu aria-hidden /> Activities
          </button>
          <span className="system-host">{profile.shortName.toLowerCase()}@portfolio</span>
        </div>
        <time className="system-clock" dateTime={now.toISOString()}>
          {formatDay(now)} <span>{formatTime(now)}</span>
        </time>
        <details ref={statusMenu} className="system-status" onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
        }}>
          <summary aria-label="Availability and links">
            <span className="status-light" aria-hidden /> Available for work <TbChevronDown aria-hidden />
          </summary>
          <div className="system-menu">
            <p>{profile.availability}</p>
            {SOCIAL.github && <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer"><TbBrandGithub aria-hidden /> GitHub</a>}
            {SOCIAL.email && <a href={`mailto:${SOCIAL.email}`}><TbMail aria-hidden /> Email</a>}
          </div>
        </details>
      </header>

      <nav ref={dock} className="desktop-dock" aria-label="Dock">
        {APPS.map((app) => {
          const running = wins.some((win) => win.id === app.id)
          return (
            <button key={app.id} type="button" data-app={app.id} data-running={running} data-active={top === app.id}
              onClick={(event) => open(app.id, event.currentTarget)} aria-label={app.title} className="dock-app">
              <AppIcon app={app} size={42} />
              <span className="dock-tooltip" aria-hidden>{app.title}</span>
            </button>
          )
        })}
        <button type="button" className="dock-app dock-overview" aria-label="Show applications" aria-expanded={overview}
          aria-controls="activities-overview" onClick={() => overview ? closeOverview() : setOverview(true)}>
          <img className="dock-grid-icon" src={appGridIcon} alt="" draggable={false} />
          <span className="dock-tooltip" aria-hidden>Show applications</span>
        </button>
      </nav>

      <nav className="desktop-shortcuts" aria-label="Desktop shortcuts" inert={overview}>
        {SHORTCUTS.map((id) => {
          const app = appById(id)
          return (
            <button key={id} type="button" onClick={(event) => open(id, event.currentTarget)}>
              <AppIcon app={app} size={52} />
              <span>{app.title}</span>
            </button>
          )
        })}
      </nav>

      {/* Fades out while any window is open, so it never peeks out half-covered. */}
      <div className="desktop-center" data-covered={wins.some((win) => !win.minimized)} inert={overview || wins.some((win) => !win.minimized)}>
        <Neofetch open={open} />
      </div>

      <button className="desktop-hint" type="button" onClick={(event) => open("terminal", event.currentTarget)} inert={overview}>
        <TbTerminal2 aria-hidden size={21} />
        <span><strong>Try the Terminal</strong><small>Type <code>help</code> to get started</small></span>
      </button>

      <div ref={workspace} className="window-workspace" inert={overview}>
        <AnimatePresence>
          {wins.map((win) => (
            <Window key={win.id} win={win} app={appById(win.id)} focused={win.id === top}
              dispatch={dispatch} open={open} onMinimize={() => minimize(win.id)} onClose={() => close(win.id)} workspace={workspace}
              launchRect={launchedFrom.current?.id === win.id ? launchedFrom.current.rect : undefined} />
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {overview && (
          <motion.div className="activities-shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }} onClick={closeOverview}>
            <motion.section id="activities-overview" className="activities-apps" role="dialog" aria-labelledby="activities-title"
              initial={{ y: 18, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: 0.98 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }} onClick={(event) => event.stopPropagation()}>
              <h2 id="activities-title"><TbGridDots aria-hidden /> Applications</h2>
              <ul>
                {APPS.map((app, index) => (
                  <li key={app.id}>
                    <button ref={index === 0 ? overviewFirstApp : undefined} type="button" className="launcher-app" onClick={(event) => open(app.id, event.currentTarget)}>
                      <AppIcon app={app} size={61} />
                      <span>{app.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="icon-credit"><a href={ICON_CREDIT.href} target="_blank" rel="noopener noreferrer">{ICON_CREDIT.label}</a></p>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      {!isKnownPath(pathname) && <NotFoundDialog path={pathname} />}
    </div>
  )
}

export const NotFoundDialog = ({ path }: { path: string }) => {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return (
    <dialog ref={ref} className="desktop-not-found" aria-modal="true" aria-labelledby="nf-title"
      onCancel={(event) => { event.preventDefault(); navigate("/") }}>
      <TbFolder className="not-found-icon" aria-hidden />
      <h2 id="nf-title">404 · File not found</h2>
      <p>The path <code>{path}</code> is unavailable.</p>
      <button type="button" autoFocus className="primary-action" onClick={() => navigate("/")}>Go to desktop</button>
    </dialog>
  )
}
