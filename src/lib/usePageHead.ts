import { useEffect } from "react"
import { projects } from "../data"
import { projectSlugFrom } from "../os/apps/Projects"
import { isKnownPath } from "../os/Desktop"
import { usePathname } from "./router"

const SITE = "https://basa-portfolio.vercel.app"
const NAME = "Bhill Gerard Basa"
// The home page's title and description come from .figma/make/site.json via index.html.
const HOME = {
  title: document.title,
  description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
}

const setTag = (selector: string, create: () => HTMLElement, attr: string, value: string | null) => {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (value === null) return el?.remove()
  if (!el) document.head.append((el = create()))
  el.setAttribute(attr, value)
}

/** Gives each address its own title, description and canonical URL; unknown addresses are not indexed. */
export const usePageHead = () => {
  const pathname = usePathname()
  useEffect(() => {
    const project = projects.find((p) => p.slug === projectSlugFrom(pathname))
    const known = isKnownPath(pathname)
    const path = project ? `/projects/${project.slug}` : /^\/projects\/?$/.test(pathname) ? "/projects" : "/"
    const head = !known
      ? { title: `Page not found | ${NAME}`, description: HOME.description }
      : project
        ? { title: `${project.title}: ${project.summary.replace(/\.$/, "")} | ${NAME}`, description: `${project.summary} ${project.solution}` }
        : path === "/projects"
          ? { title: `Projects: ${projects.map((p) => p.title).join(" and ")} | ${NAME}`, description: HOME.description }
          : HOME

    document.title = head.title
    setTag('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }), "content", head.description)
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", known ? SITE + path : null)
    setTag('meta[name="robots"]', () => Object.assign(document.createElement("meta"), { name: "robots" }), "content", known ? null : "noindex")
  }, [pathname])
}
