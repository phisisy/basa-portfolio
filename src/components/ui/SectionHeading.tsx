import type { ReactNode } from "react"
import { FadeIn } from "./FadeIn"

export const SectionHeading = ({
  children,
  className = "mb-12",
}: {
  children: ReactNode
  className?: string
}) => (
  <FadeIn>
    <h2
      className={`font-display text-xs font-bold tracking-widest text-muted uppercase ${className}`}
    >
      {children}
    </h2>
  </FadeIn>
)
