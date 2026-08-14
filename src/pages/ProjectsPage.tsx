import { useMemo, useState } from "react"
import { projects } from "../data/projects"
import { FadeIn } from "../components/ui/FadeIn"
import { Badge } from "../components/ui/Badge"
import { navigate } from "../lib/router"
import { ArrowUpRight } from "../components/ui/Icons"

const FILTERS = ["All", "Web", "Mobile", "AI", "Other"] as const

export const ProjectsPage = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All")

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter],
  )

  return (
    <div className="pt-32 pb-24 md:pt-48 md:pb-32 px-6">
      <div className="mx-auto max-w-[1440px]">
        <FadeIn>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-4">
            PROJECTS
          </h1>
          <p className="text-lg text-muted max-w-xl mb-10">
            Real, shipped work — built end to end, from database to deployment.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label="Filter projects by category">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-5 py-2.5 text-sm font-medium border transition-colors ${
                  filter === f
                    ? "bg-foreground text-white border-foreground"
                    : "bg-card text-foreground border-border hover:border-accent"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </FadeIn>

        {filtered.length === 0 ? (
          <FadeIn>
            <p className="text-muted py-16 text-center">
              No projects in this category yet — check back soon.
            </p>
          </FadeIn>
        ) : (
          <div className="grid sm:grid-cols-2 gap-8">
            {filtered.map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.08}>
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(`/projects/${project.slug}`)
                  }}
                  className="group block rounded-3xl border border-border bg-card overflow-hidden hover:border-accent hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 relative">
                    {project.featured && (
                      <span className="absolute top-4 left-4 z-10 rounded-full bg-accent text-white px-3 py-1 text-xs font-bold tracking-widest uppercase">
                        Featured
                      </span>
                    )}
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} thumbnail`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        draggable={false}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted font-medium border border-dashed border-border">
                        {project.title} Mockup
                      </div>
                    )}
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="text-xs font-bold tracking-widest text-muted uppercase mb-2">
                      {project.category}
                    </div>
                    <h2 className="font-display text-2xl font-bold mb-1">{project.title}</h2>
                    <p className="text-xs font-semibold text-accent mb-3">{project.roleTitle}</p>
                    <p className="text-muted text-sm leading-relaxed mb-4">{project.summary}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                        View Project <ArrowUpRight />
                      </span>
                      {!project.link && project.deploymentNote && (
                        <span className="text-xs text-muted">{project.deploymentNote}</span>
                      )}
                    </div>
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
