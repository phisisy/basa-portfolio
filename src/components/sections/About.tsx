import profileImg from "../../assets/images/profile-bhill.webp"
import { RevealText } from "../ui/RevealText"
import { FadeIn } from "../ui/FadeIn"

const highlights = [
  { num: "01", title: "Problem Solver" },
  { num: "02", title: "Full-Stack Developer" },
  { num: "03", title: "UI/UX Enthusiast" },
  { num: "04", title: "Continuous Learner" },
]

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-16 max-w-2xl leading-tight">
          <RevealText>A developer who likes</RevealText>
          <RevealText>to make things simple.</RevealText>
        </h2>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <div className="flex items-center gap-4 mb-8">
              <img
                src={profileImg}
                alt="Bhill Gerard Baynosa Basa"
                className="w-16 h-16 rounded-2xl object-cover object-top border border-border flex-shrink-0"
              />
              <div>
                <div className="font-display font-bold text-lg leading-tight">
                  Bhill Gerard Baynosa Basa
                </div>
                <div className="text-muted text-sm">
                  Computer Science Student &amp; Developer
                </div>
              </div>
            </div>
            <p className="text-xl md:text-2xl text-muted leading-relaxed font-light mb-6">
              I'm a Computer Science student who builds practical, working
              software — web apps, mobile apps, backend systems, and
              AI-powered features. I focus on understanding the actual
              problem first, then design, build, test, and refine the
              solution — I care as much about how something works as how it
              looks.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              Right now I'm deepening my skills in full-stack development and
              Flutter, and I'm looking for freelance projects, internships, and
              collaborations where I can build real products for real people.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((stat, i) => (
              <FadeIn key={stat.num} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-card border border-border transition-colors hover:border-accent hover:shadow-lg hover:-translate-y-1 transform duration-300">
                  <div className="font-display text-sm font-bold text-muted mb-4">
                    {stat.num}
                  </div>
                  <div className="font-medium text-lg">{stat.title}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
