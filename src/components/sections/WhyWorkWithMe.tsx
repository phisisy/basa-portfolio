import { FadeIn } from "../ui/FadeIn"
import { SectionHeading } from "../ui/SectionHeading"

// Distinct from Services ("what I can build") and About ("who I am"): this
// section is specifically about what working with me is like, from a
// client's perspective.
const reasons = [
  {
    title: "End-to-End Development",
    desc: "I work across the interface, backend, database, and application logic — not just one layer.",
  },
  {
    title: "Problem-Focused",
    desc: "I focus on understanding the actual problem before choosing the technology to solve it.",
  },
  {
    title: "Modern Development",
    desc: "I work with modern web, mobile, backend, and AI technologies — React, Flutter, PHP, Firebase.",
  },
  {
    title: "Continuous Learning",
    desc: "I actively build projects and expand what I can deliver, rather than staying in one comfort zone.",
  },
  {
    title: "Clear Communication",
    desc: "I value clear requirements, honest progress updates, and practical solutions over overpromising.",
  },
]

export const WhyWorkWithMe = () => {
  return (
    <section id="why-work-with-me" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading>WHY WORK WITH ME</SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <FadeIn key={reason.title} delay={idx * 0.08}>
              <div className="p-8 rounded-2xl bg-card border border-border h-full hover:border-accent hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="font-display text-sm font-bold text-accent mb-4">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-lg font-bold mb-3">{reason.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{reason.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
