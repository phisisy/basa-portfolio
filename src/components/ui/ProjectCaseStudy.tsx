import type { Project } from "../../data/projects"
import { Magnetic } from "./Magnetic"
import { SocialLink } from "./SocialLink"
import { Badge } from "./Badge"
import { ArrowUpRight, CheckIcon, GithubIcon } from "./Icons"

// Every field this renders comes from the project object in
// src/data/projects.ts — no content is generated on the fly, so there's
// nothing here that isn't already true. Shared between the homepage
// case-study modal and the standalone, shareable /projects/:slug page.
export const ProjectCaseStudy = ({ project }: { project: Project }) => {
  return (
    <>
      {project.featured && (
        <span className="inline-block rounded-full bg-accent text-white px-3 py-1 mb-3 text-xs font-bold tracking-widest uppercase">
          Featured Project
        </span>
      )}
      <div className="text-xs font-bold tracking-widest text-muted uppercase mb-3">
        {project.id} — {project.category}
      </div>
      <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-3">
        {project.title}
      </h2>
      <div className="text-sm text-muted mb-1">{project.meta}</div>
      <div className="text-sm font-medium text-foreground/80 mb-8">{project.role}</div>

      {project.image && (
        <div className="w-full aspect-video rounded-2xl overflow-hidden border border-border bg-gray-100 mb-10">
          <img
            src={project.image}
            alt={`${project.title} thumbnail`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="space-y-10">
        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">01 — Overview</div>
          <p className="text-lg text-muted leading-relaxed">{project.summary}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">02 — The Problem</div>
            <p className="text-muted leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">03 — The Goal</div>
            <p className="text-muted leading-relaxed">{project.goal}</p>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">04 — The Solution</div>
          <p className="text-muted leading-relaxed">{project.solution}</p>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-3">05 — Key Features</div>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-muted">
                <span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <div>
            <div className="text-xs font-bold tracking-widest text-accent uppercase mb-3">
              06 — Technical Highlights
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.highlights.map((h) => (
                <div key={h.title} className="rounded-xl border border-border bg-card p-4">
                  <div className="font-semibold text-sm mb-1">{h.title}</div>
                  <p className="text-muted text-sm leading-relaxed">{h.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-3">07 — Technical Architecture</div>
          <div className="flex flex-col gap-2">
            {project.architecture.map((layer, i) => (
              <div key={layer} className="flex items-center gap-3">
                <div className="flex-1 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium">
                  {layer}
                </div>
                {i < project.architecture.length - 1 && (
                  <span className="text-muted text-lg leading-none flex-shrink-0 rotate-90 md:rotate-0">↓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">08 — Challenges</div>
          <p className="text-muted leading-relaxed">{project.challenges}</p>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">09 — Result</div>
          <p className="text-muted leading-relaxed">{project.result}</p>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-2">10 — Lessons Learned</div>
          <p className="text-muted leading-relaxed">{project.lessons}</p>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-3">11 — Technology</div>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest text-accent uppercase mb-3">12 — Links</div>
          <div className="flex flex-wrap items-center gap-4">
            {project.link && (
              <Magnetic>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-foreground text-white px-6 py-3 font-medium transition-transform hover:bg-accent"
                >
                  View Live Project <ArrowUpRight />
                </a>
              </Magnetic>
            )}
            {project.github && (
              <SocialLink href={project.github} icon={<GithubIcon />} label="GitHub" />
            )}
            {!project.link && !project.github && (
              <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2 text-sm text-muted">
                {project.deploymentNote ?? "Private / not publicly deployed"}
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
