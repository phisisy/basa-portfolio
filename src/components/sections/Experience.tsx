import { FadeIn } from "../ui/FadeIn"
import { SectionHeading } from "../ui/SectionHeading"
import { CheckIcon } from "../ui/Icons"

export const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 bg-white/50">
      <div className="mx-auto max-w-3xl">
        <SectionHeading className="mb-16 text-center">
          EXPERIENCE &amp; EDUCATION
        </SectionHeading>

        <div className="relative border-l border-border ml-4 md:ml-8 pl-8 md:pl-12 py-4 space-y-16">
          <FadeIn delay={0.1}>
            <div className="relative group">
              <div className="absolute -left-[37px] md:-left-[53px] top-1.5 w-3 h-3 bg-accent rounded-full ring-4 ring-background group-hover:scale-150 transition-transform"></div>
              <div className="text-sm font-bold tracking-widest text-muted uppercase mb-2">
                2026 — PRESENT
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">
                Computer Science Student
              </h3>
              <p className="text-muted text-lg mb-2">
                Gordon College — focused on software engineering, web
                development, databases, and UI/UX.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-muted uppercase tracking-wide">
                <span>Web Development</span>
                <span>•</span>
                <span>Software Engineering</span>
                <span>•</span>
                <span>Databases</span>
                <span>•</span>
                <span>UI/UX</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative group">
              <div className="absolute -left-[37px] md:-left-[53px] top-1.5 w-3 h-3 bg-border rounded-full ring-4 ring-background group-hover:scale-150 group-hover:bg-accent transition-all"></div>
              <div className="text-sm font-bold tracking-widest text-muted uppercase mb-2">
                INDEPENDENT DEVELOPER
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">
                Building Real Projects
              </h3>
              <p className="text-muted text-lg mb-4">
                Designing and building personal, academic, and experimental
                software — across web, mobile, backend, and AI integrations.
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted">
                <li className="flex items-start gap-2"><span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>Designed responsive interfaces with React and Flutter</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>Developed REST APIs with PHP</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>Designed relational databases in MySQL</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>Built and shipped a Flutter mobile application</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>Integrated Firebase for auth and real-time data</li>
                <li className="flex items-start gap-2"><span className="text-accent mt-1 flex-shrink-0"><CheckIcon /></span>Implemented AI-powered features (chatbot, first aid assistant)</li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="relative group">
              <div className="absolute -left-[37px] md:-left-[53px] top-1.5 w-3 h-3 bg-foreground rounded-full ring-4 ring-background group-hover:scale-150 group-hover:bg-accent transition-all"></div>
              <div className="text-sm font-bold tracking-widest text-accent uppercase mb-2">
                NOW
              </div>
              <h3 className="font-display text-3xl font-bold">
                Building. Learning. Improving.
              </h3>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
