import type { ReactNode } from "react"
import { motion } from "framer-motion"

export const RevealText = ({
  children,
  delay = 0,
  onMount = false,
}: {
  children: ReactNode
  delay?: number
  onMount?: boolean
}) => (
  <div className="overflow-hidden">
    <motion.div
      initial={{ y: "110%" }}
      {...(onMount
        ? { animate: { y: 0 } }
        : { whileInView: { y: 0 }, viewport: { once: true, margin: "-50px" } })}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay }}
    >
      {children}
    </motion.div>
  </div>
)
