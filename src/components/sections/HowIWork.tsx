import { FadeIn } from "../ui/FadeIn"
import { SectionHeading } from "../ui/SectionHeading"

const steps = [
  { num: "01", title: "Discover", desc: "Understand the idea, requirements, users, and goals." },
  { num: "02", title: "Design", desc: "Plan the structure and user experience before development." },
  { num: "03", title: "Build", desc: "Develop the frontend, backend, database, and integrations." },
  { num: "04", title: "Test", desc: "Test functionality, responsiveness, usability, and edge cases." },
  { num: "05", title: "Launch", desc: "Deploy the product and provide a clean handoff." },
]

export const HowIWork = () => {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading>HOW I WORK</SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <FadeIn key={step.num} delay={idx * 0.08}>
              <div className="relative p-6 rounded-2xl border border-border bg-card h-full hover:border-accent hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="font-display text-3xl font-bold text-accent-soft mb-4">
                  {step.num}
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
