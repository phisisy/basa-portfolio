import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { projects, type Project } from "../../data/projects"
import { FadeIn } from "../ui/FadeIn"
import { ProjectCard } from "../ui/ProjectCard"
import { ProjectModal } from "./ProjectModal"
import { navigate } from "../../lib/router"
import { ArrowUpRight } from "../ui/Icons"

export const Projects = () => {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: targetRef })
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const count = projects.length
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((count - 1) / count) * 100}%`])
  const activeIndex = useTransform(scrollYProgress, (v) => Math.min(count - 1, Math.floor(v * count)))
  const [activeLabel, setActiveLabel] = useState("01")

  useEffect(() => {
    const unsub = activeIndex.on("change", (v) => {
      setActiveLabel(projects[v]?.id ?? "01")
    })
    return () => unsub()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      ref={targetRef}
      id="work"
      className="relative bg-background"
      style={{ height: `${count * 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute top-20 left-6 md:left-24 z-10 flex items-end gap-4">
          <div>
            <FadeIn>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-2">
                SELECTED WORK
              </h2>
              <p className="text-muted">Scroll to explore →</p>
            </FadeIn>
          </div>
          <div className="hidden md:block font-display text-sm font-bold text-muted tracking-widest pb-2">
            {activeLabel} / {String(count).padStart(2, "0")}
          </div>
        </div>

        <FadeIn delay={0.15}>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault()
              navigate("/projects")
            }}
            className="absolute top-20 right-6 md:right-24 z-10 hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent transition-colors"
          >
            View All Projects <ArrowUpRight />
          </a>
        </FadeIn>

        <motion.div
          style={{ x, width: `${count * 100}vw` }}
          className="flex"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="w-screen flex items-center justify-center px-6 md:px-24"
            >
              <ProjectCard project={project} onViewCaseStudy={setActiveProject} />
            </div>
          ))}
        </motion.div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
