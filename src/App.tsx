import { useEffect, useState } from "react"
import { MotionConfig } from "framer-motion"
import { Desktop } from "./os/Desktop"
import { MobileLauncher } from "./os/MobileLauncher"
import { profile, projects, SOCIAL } from "./data"
import { finishBoot } from "./boot"
import { usePageHead } from "./lib/usePageHead"

const DESKTOP_QUERY = "(min-width: 768px)"

function useIsDesktop() {
  const [match, setMatch] = useState(() => window.matchMedia(DESKTOP_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = () => setMatch(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])
  return match
}

export default function App() {
  const isDesktop = useIsDesktop()
  usePageHead()
  useEffect(finishBoot, []) // the desktop is now in the DOM, so the boot splash can go
  return (
    <MotionConfig reducedMotion="user">
      {/* Plain-text summary for search engines and screen readers; the desktop itself is visual. */}
      <div className="sr-only">
        <h1>{profile.name} — {profile.title}</h1>
        <p>{profile.tagline} {profile.bio[0]}</p>
        <h2>Projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>{p.title}. {p.summary}</li>
          ))}
        </ul>
        <h2>Contact</h2>
        <p>{SOCIAL.email} {SOCIAL.github}</p>
      </div>
      <main>{isDesktop ? <Desktop /> : <MobileLauncher />}</main>
    </MotionConfig>
  )
}
