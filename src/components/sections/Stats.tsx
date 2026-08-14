import { FadeIn } from "../ui/FadeIn"

// Quick, honest credibility strip — no invented numbers.
const stats = [
  "2+ Featured Projects",
  "Full-Stack Development",
  "Mobile Development",
  "UI/UX & Product Design",
]

export const Stats = () => {
  return (
    <section className="border-y border-border bg-white/60">
      <div className="mx-auto max-w-[1440px] px-6 py-6 md:py-8">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-10 gap-y-3 text-center md:text-left">
          {stats.map((stat, i) => (
            <FadeIn key={stat} delay={i * 0.05}>
              <div className="text-sm md:text-base font-semibold tracking-tight text-foreground/80">
                {stat}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
