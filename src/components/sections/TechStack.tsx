import { TECH_CATEGORIES } from "../../data/skills"
import { FadeIn } from "../ui/FadeIn"
import { SectionHeading } from "../ui/SectionHeading"

export const TechStack = () => {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 bg-white/50">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading>TOOLS & TECHNOLOGIES</SectionHeading>

        <div className="space-y-10">
          {TECH_CATEGORIES.map((category, ci) => (
            <FadeIn key={category.label} delay={ci * 0.08}>
              <div>
                <div className="text-xs font-bold tracking-widest text-accent uppercase mb-4">
                  {category.label}
                </div>
                <div className="flex flex-wrap gap-4">
                  {category.items.map(({ name, Icon, color }) => (
                    <div
                      key={name}
                      className="flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-border shadow-sm hover:shadow-md hover:border-accent transition-all hover:-translate-y-1 cursor-default group"
                    >
                      <Icon
                        size={22}
                        color={color}
                        className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="font-medium">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
