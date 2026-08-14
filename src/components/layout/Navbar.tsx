import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { SOCIAL } from "../../config/social"
import { useScrollDirection } from "../../hooks/useScrollDirection"
import { Magnetic } from "../ui/Magnetic"
import { SocialLink } from "../ui/SocialLink"
import { useSmartLink } from "../../lib/router"
import { ArrowUpRight, CloseIcon, FacebookIcon, GithubIcon, MenuIcon } from "../ui/Icons"

// "Projects" is a real route (the full filterable grid); the rest are
// same-page anchors that only resolve on the home page. useSmartLink()
// routes home first if we're elsewhere, then lets the anchor resolve.
const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  // Tracks whether the initial page-load reveal animation has finished, so
  // the (slower, cinematic) entrance transition doesn't get reused for the
  // (faster, subtle) scroll hide/show transition.
  const [hasEntered, setHasEntered] = useState(false)
  const navHidden = useScrollDirection({ revealThreshold: 80, sensitivity: 10 })
  const prefersReducedMotion = useReducedMotion()
  const handleLinkClick = useSmartLink()

  // Never hide the navbar while the mobile menu overlay is open.
  const isHidden = navHidden && !mobileOpen

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: isHidden ? "-100%" : 0,
          opacity: 1,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : hasEntered
              ? { duration: 0.28, ease: [0.33, 1, 0.68, 1] }
              : { duration: 0.8, ease: [0.33, 1, 0.68, 1] }
        }
        onAnimationComplete={() => setHasEntered(true)}
        style={{ willChange: "transform" }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 mix-blend-difference text-white"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-center justify-between rounded-full px-6 py-3">
            <a
              href="#home"
              onClick={(e) => handleLinkClick("#home", e)}
              className="font-display text-xl font-bold tracking-tight"
            >
              BHILL.
            </a>

            <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/70">
              {NAV_LINKS.slice(1).map((link) => (
                <Magnetic key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(link.href, e)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden lg:block">
                <Magnetic>
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick("#contact", e)}
                    className="flex items-center gap-1 font-display font-medium text-sm transition-opacity hover:opacity-70"
                  >
                    Let's Talk <ArrowUpRight />
                  </a>
                </Magnetic>
              </div>

              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className="lg:hidden flex items-center justify-center w-9 h-9 -mr-2"
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-foreground text-white lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4">
              <span className="font-display text-xl font-bold tracking-tight">BHILL.</span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex items-center justify-center w-9 h-9 -mr-2"
              >
                <CloseIcon />
              </button>
            </div>
            <nav className="flex-1 flex flex-col justify-center gap-2 px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false)
                    handleLinkClick(link.href, e)
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  className="font-display text-4xl font-bold py-3 border-b border-white/10"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="px-6 py-8 flex items-center gap-6 text-sm text-white/60">
              <SocialLink href={SOCIAL.github} icon={<GithubIcon />} label="GitHub" className="text-white/60 hover:text-white" />
              <SocialLink href={SOCIAL.facebook} icon={<FacebookIcon />} label="Facebook" className="text-white/60 hover:text-white" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
