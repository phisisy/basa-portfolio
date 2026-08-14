import { useEffect, useState } from "react"
import { motion } from "framer-motion"

// --- Global Custom Cursor ---
export const Cursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Touch/coarse-pointer devices (phones, tablets) don't have a hover
    // cursor to replace — skip attaching the listener entirely there,
    // rather than relying on the `hidden md:flex` breakpoint alone.
    if (window.matchMedia("(pointer: coarse)").matches) return
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      const target = e.target as HTMLElement
      setIsHovering(
        window.getComputedStyle(target).cursor === "pointer" ||
          target.tagName.toLowerCase() === "a" ||
          target.tagName.toLowerCase() === "button",
      )
    }
    window.addEventListener("mousemove", updateMousePosition)
    return () => window.removeEventListener("mousemove", updateMousePosition)
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full border border-accent pointer-events-none z-[100] mix-blend-difference hidden md:flex items-center justify-center bg-white/10 backdrop-blur-sm motion-reduce:hidden"
      animate={{
        x: mousePosition.x - 12,
        y: mousePosition.y - 12,
        scale: isHovering ? 2 : 1,
        backgroundColor: isHovering
          ? "rgba(255,255,255,1)"
          : "rgba(255,255,255,0.1)",
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.2 }}
    />
  )
}
