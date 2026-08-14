import { useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import type { Project } from "../../data/projects"
import { ProjectCaseStudy } from "../ui/ProjectCaseStudy"
import { CloseIcon } from "../ui/Icons"

export const ProjectModal = ({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) => {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-start md:items-center justify-center p-0 md:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            className="relative z-10 w-full md:max-w-3xl h-full md:h-auto md:max-h-[88vh] bg-background md:rounded-3xl overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="sticky top-4 left-full -mr-2 mb-[-2.5rem] z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md border border-border hover:bg-gray-50"
            >
              <CloseIcon />
            </button>

            <div className="px-6 md:px-12 pt-10 pb-16">
              <ProjectCaseStudy project={project} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
