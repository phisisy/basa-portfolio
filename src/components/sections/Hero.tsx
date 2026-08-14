import { motion, useScroll, useTransform } from "framer-motion"
import { SiFlutter, SiPhp, SiReact } from "react-icons/si"
import profileImg from "../../assets/images/profile-bhill.webp"
import { Magnetic } from "../ui/Magnetic"
import { RevealText } from "../ui/RevealText"
import { FadeIn } from "../ui/FadeIn"
import { ArrowUpRight } from "../ui/Icons"

export const Hero = () => {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1000], [0, 250])
  const y2 = useTransform(scrollY, [0, 1000], [0, 150])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6 min-h-screen flex items-center"
    >
      <div className="mx-auto max-w-[1440px] grid md:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          style={{ opacity }}
          className="flex flex-col items-start z-10"
        >
          <FadeIn delay={0.1} onMount>
            <div className="inline-block rounded-full bg-accent-soft px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-accent border border-accent/20">
              COMPUTER SCIENCE STUDENT • FULL-STACK DEVELOPER
            </div>
          </FadeIn>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-8">
            <RevealText delay={0.2} onMount>I BUILD DIGITAL</RevealText>
            <RevealText delay={0.3} onMount>
              <span className="text-gradient-accent">PRODUCTS</span>
            </RevealText>
            <RevealText delay={0.4} onMount>PEOPLE ACTUALLY USE.</RevealText>
          </h1>

          <FadeIn delay={0.5} onMount>
            <p className="text-lg md:text-xl text-muted max-w-md mb-10 leading-relaxed">
              I build responsive websites, web applications, backend systems,
              and mobile experiences — turning ideas into functional digital
              products from design to deployment.
            </p>
          </FadeIn>

          <FadeIn delay={0.6} onMount>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Magnetic>
                <a
                  href="#work"
                  className="flex items-center gap-2 rounded-full bg-foreground text-white px-6 py-3 font-medium transition-transform hover:scale-105 active:scale-95"
                >
                  View My Work <ArrowUpRight />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="rounded-full border border-border bg-card px-6 py-3 font-medium transition-colors hover:bg-gray-50"
                >
                  Let's Work Together <ArrowUpRight />
                </a>
              </Magnetic>
            </div>
          </FadeIn>

          <FadeIn delay={0.7} onMount>
            <div className="flex flex-col gap-2 text-sm font-medium text-muted tracking-wide">
              <div className="flex items-center gap-3 uppercase">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse motion-reduce:animate-none"></div>
                Available for freelance projects &amp; internship opportunities
              </div>
              <div className="pl-5 normal-case text-muted/80">Based in the Philippines</div>
            </div>
          </FadeIn>
        </motion.div>

        {/* Abstract Parallax Composition */}
        <div className="relative h-[420px] md:h-[620px] w-full flex items-center justify-center">
          {/* Micro detail: faint dot grid */}
          <div
            className="absolute inset-0 opacity-[0.35] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-border) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          ></div>

          {/* Ambient glow blobs */}
          <motion.div
            style={{ y: y1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-accent-soft rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob motion-reduce:animate-none"
          ></motion.div>
          <motion.div
            style={{ y: y2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 motion-reduce:animate-none"
          ></motion.div>
          {/* Soft glow directly behind the window, for elevation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[420px] md:h-[420px] bg-white rounded-full blur-2xl opacity-60 pointer-events-none"></div>

          {/* Micro detail: tiny floating particles */}
          {[
            { top: "10%", left: "16%", size: "w-1.5 h-1.5", duration: 4, delay: 0 },
            { top: "20%", left: "84%", size: "w-2 h-2", duration: 5, delay: 0.6 },
            { top: "78%", left: "10%", size: "w-1.5 h-1.5", duration: 4.5, delay: 1.1 },
            { top: "85%", left: "80%", size: "w-1 h-1", duration: 5.5, delay: 1.6 },
          ].map((p, i) => (
            <motion.div
              key={i}
              className={`absolute ${p.size} rounded-full bg-accent/30 z-10 pointer-events-none motion-reduce:hidden`}
              style={{ top: p.top, left: p.left }}
              animate={{ y: [0, -10, 0], opacity: [0.25, 0.7, 0.25] }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: p.delay,
              }}
            ></motion.div>
          ))}

          {/* Profile portrait card */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, rotate: 3 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.4, type: "spring" }}
            whileHover={{ scale: 1.02 }}
            className="relative z-10 w-full max-w-xs sm:max-w-sm md:max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/70 bg-gradient-to-b from-accent-soft/70 via-white to-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.3),0_8px_30px_-8px_rgba(147,51,234,0.15),0_24px_48px_-12px_rgba(17,17,17,0.16)]"
          >
            {/* Subtle radial glow inside the card, behind the subject */}
            <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[70%] aspect-square bg-accent-soft/80 rounded-full blur-3xl opacity-70 pointer-events-none"></div>

            {/* Portrait photo (background removed, chest-up crop) */}
            <img
              src={profileImg}
              alt="Bhill Gerard Baynosa Basa"
              className="absolute inset-x-0 bottom-0 w-full h-full object-contain object-bottom"
              draggable={false}
            />

            {/* Soft bottom vignette for grounding/depth */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/[0.06] to-transparent pointer-events-none"></div>

            {/* Micro detail: faint dot grid confined to the card, top corner */}
            <div
              className="absolute top-0 right-0 w-24 h-24 opacity-[0.25] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(var(--color-accent) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            ></div>
          </motion.div>

          {/* Floating badge — availability */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 1, delay: 1 }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="absolute bottom-[8%] -left-2 md:left-0 z-20 rounded-xl bg-white/90 backdrop-blur-md shadow-[0_4px_10px_-2px_rgba(17,17,17,0.06),0_16px_32px_-8px_rgba(17,17,17,0.12)] border border-border px-4 py-3 flex items-center gap-2.5"
          >
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 motion-reduce:animate-none"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <div className="text-xs leading-tight">
              <div className="font-semibold text-foreground">Available to build</div>
              <div className="text-muted">✦ Web &amp; Mobile</div>
            </div>
          </motion.div>

          {/* Floating badge — tech stack chip */}
          <motion.div
            initial={{ opacity: 0, y: -20, rotate: 5 }}
            animate={{ opacity: 1, y: 0, rotate: 8 }}
            transition={{ duration: 1, delay: 1.15 }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="hidden sm:flex absolute top-[6%] -right-2 md:right-0 z-20 items-center gap-2 rounded-xl bg-white/90 backdrop-blur-md shadow-[0_4px_10px_-2px_rgba(17,17,17,0.06),0_16px_32px_-8px_rgba(17,17,17,0.12)] border border-border px-3.5 py-2.5"
          >
            <SiReact className="text-sky-400 flex-shrink-0" size={16} />
            <SiFlutter className="text-sky-600 flex-shrink-0" size={16} />
            <SiPhp className="text-indigo-400 flex-shrink-0" size={16} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
