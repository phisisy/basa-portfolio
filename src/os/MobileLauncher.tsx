import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { TbArrowLeft, TbBrandUbuntu, TbGridDots, TbTerminal2 } from "react-icons/tb"
import { profile } from "../data"
import { navigate, usePathname } from "../lib/router"
import { APPS, AppIcon, ICON_CREDIT, appById } from "./apps"
import { projectSlugFrom } from "./apps/Projects"
import { isKnownPath, NotFoundDialog } from "./Desktop"
import type { AppId } from "./windows"
import { formatTime, useClock } from "./useClock"

const isProjectPath = (path: string) => path.startsWith("/projects") && isKnownPath(path)

export const MobileLauncher = () => {
  const pathname = usePathname()
  const slug = projectSlugFrom(pathname)
  const now = useClock()
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState<AppId | null>(() => isProjectPath(pathname) ? "projects" : null)
  const app = active && appById(active)
  const backButton = useRef<HTMLButtonElement>(null)
  const launcherButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isProjectPath(pathname)) setActive("projects")
  }, [pathname])

  useEffect(() => {
    if (active) backButton.current?.focus()
    else launcherButton.current?.focus()
  }, [active])

  const back = () => {
    if (active === "projects" && slug) {
      navigate("/projects")
      return
    }
    if (active === "projects" && isProjectPath(pathname)) navigate("/")
    setActive(null)
  }

  return (
    <div className="mobile-desktop wallpaper">
      <header className="mobile-status">
        <span><TbBrandUbuntu aria-hidden /> {profile.shortName.toLowerCase()}@portfolio</span>
        <time dateTime={now.toISOString()}>{formatTime(now)}</time>
      </header>

      <div className="mobile-launcher" inert={Boolean(active)}>
        <div className="mobile-profile">
          <img src={profile.image} alt="" />
          <div>
            <p className="app-path"><TbTerminal2 aria-hidden /> ~ / portfolio</p>
            <h2>{profile.name}<span>.</span></h2>
          </div>
          <p>{profile.title}</p>
        </div>
        <section aria-labelledby="mobile-apps">
          <h3 id="mobile-apps"><TbGridDots aria-hidden /> Applications</h3>
          <ul className="mobile-apps">
            {APPS.map((item) => (
              <li key={item.id}>
                <button type="button" className="launcher-app" onClick={(event) => {
                  launcherButton.current = event.currentTarget
                  setActive(item.id)
                }}>
                  <AppIcon app={item} size={55} />
                  <span>{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <p className="icon-credit"><a href={ICON_CREDIT.href} target="_blank" rel="noopener noreferrer">{ICON_CREDIT.label}</a></p>
      </div>

      <AnimatePresence>
        {app && (
          <motion.section key={app.id} className="mobile-sheet" role="dialog" aria-label={app.title}
            initial={{ y: 34, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }}
            transition={reducedMotion ? { duration: 0 } : { type: "spring", duration: 0.36, bounce: 0.08 }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && !document.querySelector(":modal")) back()
            }}>
            <header className="mobile-sheet-title">
              <button ref={backButton} type="button" onClick={back} aria-label="Back">
                <TbArrowLeft aria-hidden size={21} />
              </button>
              <span><img src={app.image} alt="" /> {app.title}</span>
            </header>
            <div className="window-body"><app.Component open={setActive} /></div>
          </motion.section>
        )}
      </AnimatePresence>

      {!isKnownPath(pathname) && <NotFoundDialog path={pathname} />}
    </div>
  )
}
