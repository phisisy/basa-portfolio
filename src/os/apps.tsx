import type { ComponentType, CSSProperties } from "react"
import type { IconType } from "react-icons"
import {
  TbBriefcase, TbCode, TbFolder, TbMail, TbRosetteDiscountCheck, TbTerminal2, TbUser,
} from "react-icons/tb"
import type { AppId } from "./windows"
import { About } from "./apps/About"
import { Projects } from "./apps/Projects"
import { Skills } from "./apps/Skills"
import { Experience } from "./apps/Experience"
import { Certifications } from "./apps/Certifications"
import { Contact } from "./apps/Contact"
import { Terminal } from "./apps/Terminal"

export type AppProps = { open: (id: AppId) => void }

export type AppDef = {
  id: AppId
  title: string
  Icon: IconType
  tint: string
  Component: ComponentType<AppProps>
  size: { w: number; h: number }
}

export const APPS: AppDef[] = [
  { id: "about", title: "About Me", Icon: TbUser, tint: "#ffa583", Component: About, size: { w: 846, h: 574 } },
  { id: "projects", title: "Projects", Icon: TbFolder, tint: "#ffd092", Component: Projects, size: { w: 880, h: 636 } },
  { id: "skills", title: "Skills", Icon: TbCode, tint: "#c7afff", Component: Skills, size: { w: 732, h: 620 } },
  { id: "experience", title: "Experience", Icon: TbBriefcase, tint: "#9fbeff", Component: Experience, size: { w: 672, h: 552 } },
  { id: "certifications", title: "Certifications", Icon: TbRosetteDiscountCheck, tint: "#ffd686", Component: Certifications, size: { w: 674, h: 506 } },
  { id: "contact", title: "Contact", Icon: TbMail, tint: "#faa6d1", Component: Contact, size: { w: 658, h: 480 } },
  { id: "terminal", title: "Terminal", Icon: TbTerminal2, tint: "#99e4bd", Component: Terminal, size: { w: 720, h: 468 } },
]

export const appById = (id: AppId) => APPS.find((app) => app.id === id)!

export const AppIcon = ({ app, size = 42 }: { app: AppDef; size?: number }) => (
  <span
    className="app-icon"
    style={{ "--icon-tint": app.tint, "--icon-size": size + "px" } as CSSProperties}
    aria-hidden
  >
    <app.Icon size={Math.round(size * 0.54)} strokeWidth={1.75} />
  </span>
)
