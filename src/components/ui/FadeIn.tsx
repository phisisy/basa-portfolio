import type { ReactNode } from "react"
import { motion } from "framer-motion"

export const FadeIn = ({
  children,
  delay = 0,
  className = "",
  onMount = false,
}: {
  children: ReactNode
  delay?: number
  className?: string
  onMount?: boolean
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    {...(onMount
      ? { animate: { opacity: 1, y: 0 } }
      : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-50px" } })}
    transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
)
