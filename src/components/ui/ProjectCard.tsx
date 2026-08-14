import type { Project } from "../../data/projects"
import { Magnetic } from "./Magnetic"
import { Badge } from "./Badge"
import { ArrowUpRight, CheckIcon } from "./Icons"

export const ProjectCard = ({
  project,
  onViewCaseStudy,
}: {
  project: Project
  onViewCaseStudy: (project: Project) => void
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center w-full max-w-[1440px] mx-auto mt-20 max-h-[80vh] overflow-y-auto md:overflow-visible">
      {/* Image / Thumbnail with Hover Scale */}
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group w-full aspect-[4/3] rounded-3xl bg-gray-100 border border-border overflow-hidden relative cursor-pointer block flex-shrink-0"
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} thumbnail`}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          ) : (
            <div className="absolute inset-0 bg-white shadow-sm border border-border border-dashed flex items-center justify-center text-muted font-medium text-center px-6 group-hover:scale-105 transition-transform duration-700">
              {project.title} Mockup
            </div>
          )}
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500"></div>
        </a>
      ) : (
        <div className="group w-full aspect-[4/3] rounded-3xl bg-gray-100 border border-border overflow-hidden relative cursor-default flex-shrink-0">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} thumbnail`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          ) : (
            <div className="absolute inset-0 bg-white shadow-sm border border-border border-dashed flex items-center justify-center text-muted font-medium text-center px-6">
              {project.title} Mockup
            </div>
          )}
        </div>
      )}

      {/* Info */}
      <div className="flex flex-col items-start">
        {project.featured && (
          <span className="inline-block rounded-full bg-accent text-white px-3 py-1 mb-4 text-xs font-bold tracking-widest uppercase">
            Featured Project
          </span>
        )}
        <div className="text-xs font-bold tracking-widest text-muted uppercase mb-4">
          {project.id} — {project.category}
        </div>
        <h3 className="font-display text-3xl md:text-4xl font-bold mb-3">
          {project.title}
        </h3>
        <p className="text-sm font-semibold text-accent mb-3">{project.roleTitle}</p>
        <p className="text-lg text-muted mb-6 leading-relaxed">
          {project.summary}
        </p>

        <div className="grid sm:grid-cols-2 gap-5 mb-6 w-full">
          <div>
            <div className="text-xs font-bold tracking-widest text-accent uppercase mb-1.5">
              Problem
            </div>
            <p className="text-sm text-muted leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <div className="text-xs font-bold tracking-widest text-accent uppercase mb-1.5">
              Solution
            </div>
            <p className="text-sm text-muted leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="mb-6 w-full">
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">
            Key Features
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-muted">
                <span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Magnetic>
            <button
              type="button"
              onClick={() => onViewCaseStudy(project)}
              className="flex items-center gap-2 rounded-full bg-foreground text-white px-8 py-4 font-medium transition-transform hover:bg-accent"
            >
              View Case Study <ArrowUpRight />
            </button>
          </Magnetic>
          {project.link && (
            <Magnetic>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border bg-card px-8 py-4 font-medium transition-colors hover:bg-gray-50"
              >
                View Live Project <ArrowUpRight />
              </a>
            </Magnetic>
          )}
          {!project.link && project.deploymentNote && (
            <span className="text-sm text-muted px-4 py-2 rounded-full border border-dashed border-border">
              {project.deploymentNote}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
