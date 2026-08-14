import { FadeIn } from "../ui/FadeIn"
import { Magnetic } from "../ui/Magnetic"
import { navigate, useSmartLink } from "../../lib/router"
import { ArrowUpRight } from "../ui/Icons"

export const NeedASolution = () => {
  const handleLinkClick = useSmartLink()

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-[1440px]">
        <FadeIn>
          <div className="rounded-3xl bg-foreground text-white px-8 py-16 md:px-16 md:py-20 text-center">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-5 max-w-2xl mx-auto">
              Need a Digital Solution?
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Whether it's a business website, a custom web application, a mobile app,
              a management system, or an AI-powered feature — I can help turn your
              requirements into a working product.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick("#contact", e)}
                  className="flex items-center gap-2 rounded-full bg-accent text-white px-7 py-3.5 font-medium transition-transform hover:scale-105"
                >
                  Start a Project <ArrowUpRight />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/projects"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate("/projects")
                  }}
                  className="flex items-center gap-2 rounded-full bg-white/10 text-white border border-white/20 px-7 py-3.5 font-medium transition-colors hover:bg-white/20"
                >
                  View My Work <ArrowUpRight />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick("#contact", e)}
                  className="flex items-center gap-2 rounded-full text-white/80 px-7 py-3.5 font-medium transition-colors hover:text-white"
                >
                  Contact Me
                </a>
              </Magnetic>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
