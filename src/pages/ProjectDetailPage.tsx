import { projects } from "../data/projects"
import { ProjectCaseStudy } from "../components/ui/ProjectCaseStudy"
import { FadeIn } from "../components/ui/FadeIn"
import { navigate } from "../lib/router"
import { NotFound } from "./NotFound"

export const ProjectDetailPage = ({ slug }: { slug: string }) => {
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <NotFound />

  return (
    <div className="pt-28 pb-24 md:pt-40 md:pb-32 px-6">
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault()
              navigate("/projects")
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent transition-colors mb-8"
          >
            ← Back to Projects
          </a>
        </FadeIn>
        <FadeIn delay={0.05}>
          <ProjectCaseStudy project={project} />
        </FadeIn>
      </div>
    </div>
  )
}
