import { useLayoutEffect, useRef } from "react"
import { projects } from "../../data"
import { ProjectCaseStudy } from "../../components/ui/ProjectCaseStudy"
import { navigate, usePathname } from "../../lib/router"
import { MdArrowBack, MdFolder } from "react-icons/md"

// The URL is the source of truth for which project is open, so /projects/:slug links are shareable.
export const projectSlugFrom = (pathname: string) => pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]

export const Projects = () => {
  const slug = projectSlugFrom(usePathname())
  const project = projects.find((p) => p.slug === slug)
  const view = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    view.current?.parentElement?.scrollTo({ top: 0, behavior: "instant" })
  }, [slug])

  if (project) {
    return (
      <div ref={view}>
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-border bg-panel px-3 py-2 text-sm">
          <button type="button" onClick={() => navigate("/projects")} className="flex items-center gap-1 rounded px-2 py-1 hover:bg-card" aria-label="Back to all projects">
            <MdArrowBack /> Back
          </button>
          <span className="text-muted">~/projects/{project.slug}</span>
        </div>
        <div className="p-6">
          <ProjectCaseStudy project={project} />
        </div>
      </div>
    )
  }

  return (
    <div ref={view} className="p-4">
      <div className="mb-4 flex items-center gap-2 text-sm text-muted">
        <MdFolder className="text-accent" /> ~/projects — {projects.length} items
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => navigate(`/projects/${p.slug}`)}
            className="group overflow-hidden rounded-xl border border-border bg-card text-left transition-colors hover:border-accent"
          >
            {p.image && <img src={p.image} alt="" className="aspect-video w-full object-cover" />}
            <div className="space-y-2 p-4">
              <div className="flex items-center gap-2">
                <h2 className="font-bold group-hover:text-accent">{p.title}</h2>
                {p.featured && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase text-accent">Featured</span>}
              </div>
              <p className="text-xs text-muted">{p.meta}</p>
              <p className="text-sm text-muted">{p.summary}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="rounded bg-panel px-2 py-0.5 text-xs">{t}</span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
