import { projects } from "../../data/projects"
import { certifications } from "../../data/certifications"
import type { ReactElement } from "react"
import { FadeIn } from "../ui/FadeIn"
import { SectionHeading } from "../ui/SectionHeading"
import { navigate } from "../../lib/router"
import { AiIcon, BackendIcon, MobileIcon, ProofIcon, WebDevIcon } from "../ui/Icons"

// Every figure here is derived directly from data/projects.ts and
// data/certifications.ts at build time — nothing is a hand-typed stat, so
// there's no number here to drift out of sync or quietly become a lie.
export const ProofOfWork = () => {
  const projectCount = projects.length
  const hasFullStack = projects.some((p) => p.tags.includes("Web"))
  const hasMobile = projects.some((p) => p.tags.includes("Mobile"))
  const hasAI = projects.some((p) => p.tags.includes("AI"))
  const cert = certifications[0]

  const cards = [
    {
      icon: <ProofIcon />,
      title: `${projectCount} Real Projects`,
      desc: "Built end to end — not tutorials or templates. Each one is documented as a full case study, not just a screenshot.",
      cta: { label: "View Projects", href: "/projects" },
    },
    hasFullStack && {
      icon: <WebDevIcon />,
      title: "Full-Stack Development",
      desc: "Frontend, backend, REST APIs, and relational databases — built and connected end to end, not just the UI layer.",
    },
    hasMobile && {
      icon: <MobileIcon />,
      title: "Mobile Development",
      desc: "A shipped Flutter application (CampusCare) with real-time state across mobile, API, and backend.",
    },
    hasAI && {
      icon: <AiIcon />,
      title: "AI Integration",
      desc: "Working AI features in production code — a local first-aid assistant and an AI ordering chatbot, not just API calls in a demo.",
    },
    cert && {
      icon: <BackendIcon />,
      title: cert.title.replace("National Certificate II — ", "NC II — "),
      desc: `Issued by ${cert.issuer}. Verifiable credential, not a self-reported skill.`,
      cta: { label: "View Certification", hash: "#certifications" },
    },
  ].filter(Boolean) as { icon: ReactElement; title: string; desc: string; cta?: { label: string; href?: string; hash?: string } }[]

  return (
    <section id="proof" className="py-24 md:py-32 px-6 bg-white/50">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading className="mb-3">PROOF OF WORK</SectionHeading>
        <p className="text-muted text-lg max-w-xl mb-12">
          What I can build, backed by what I've actually built.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.08}>
              <div className="p-8 rounded-2xl bg-card border border-border h-full flex flex-col hover:border-accent hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-6 text-accent">
                  {card.icon}
                </div>
                <h3 className="font-display text-lg font-bold mb-3">{card.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-5 flex-1">{card.desc}</p>
                {card.cta && (
                  <a
                    href={card.cta.href ?? card.cta.hash}
                    onClick={(e) => {
                      if (card.cta?.href) {
                        e.preventDefault()
                        navigate(card.cta.href)
                      }
                      // hash links (e.g. #certifications) resolve natively —
                      // this section only ever renders on the home page
                    }}
                    className="text-sm font-semibold text-accent hover:underline"
                  >
                    {card.cta.label} →
                  </a>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
