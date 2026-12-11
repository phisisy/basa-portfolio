import type { ComponentType, CSSProperties } from "react"
import type { AppId } from "./windows"
import { About } from "./apps/About"
import { Projects } from "./apps/Projects"
import { Skills } from "./apps/Skills"
import { Experience } from "./apps/Experience"
import { Certifications } from "./apps/Certifications"
import { Contact } from "./apps/Contact"
import { Terminal } from "./apps/Terminal"
// Real Ubuntu app icons from the Yaru theme (CC BY-SA 4.0); see src/assets/icons/CREDITS.md.
import aboutIcon from "../assets/icons/about.webp"
import projectsIcon from "../assets/icons/projects.webp"
import skillsIcon from "../assets/icons/skills.webp"
import experienceIcon from "../assets/icons/experience.webp"
import certificationsIcon from "../assets/icons/certifications.webp"
import contactIcon from "../assets/icons/contact.webp"
import terminalIcon from "../assets/icons/terminal.webp"
export { default as appGridIcon } from "../assets/icons/app-grid.webp"

export const ICON_CREDIT = { label: "Icons: Yaru by Ubuntu (CC BY-SA 4.0)", href: "https://github.com/ubuntu/yaru" }

export type AppProps = { open: (id: AppId) => void }

export type AppDef = {
  id: AppId
  title: string
  image: string
  Component: ComponentType<AppProps>
  size: { w: number; h: number }
}

export const APPS: AppDef[] = [
  { id: "about", title: "About Me", image: aboutIcon, Component: About, size: { w: 846, h: 574 } },
  { id: "projects", title: "Projects", image: projectsIcon, Component: Projects, size: { w: 880, h: 636 } },
  { id: "skills", title: "Skills", image: skillsIcon, Component: Skills, size: { w: 732, h: 620 } },
  { id: "experience", title: "Experience", image: experienceIcon, Component: Experience, size: { w: 672, h: 552 } },
  { id: "certifications", title: "Certifications", image: certificationsIcon, Component: Certifications, size: { w: 674, h: 506 } },
  { id: "contact", title: "Contact", image: contactIcon, Component: Contact, size: { w: 658, h: 480 } },
  { id: "terminal", title: "Terminal", image: terminalIcon, Component: Terminal, size: { w: 720, h: 468 } },
]

export const appById = (id: AppId) => APPS.find((app) => app.id === id)!

export const AppIcon = ({ app, size = 42 }: { app: AppDef; size?: number }) => (
  <span
    className="app-icon"
    style={{ "--icon-size": size + "px" } as CSSProperties}
    aria-hidden
  >
    <img src={app.image} alt="" width={size} height={size} draggable={false} />
  </span>
)
