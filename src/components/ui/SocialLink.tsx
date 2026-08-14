import type { ReactNode } from "react"
import { Magnetic } from "./Magnetic"

// A social link that renders as a real, working link when a destination is
// configured in SOCIAL (see src/config/social.ts), and as a muted,
// non-clickable label otherwise — so we never ship a fake "#" link or an
// invented URL.
export const SocialLink = ({
  href,
  icon,
  label,
  className = "",
}: {
  href: string
  icon: ReactNode
  label: string
  className?: string
}) => {
  if (!href) {
    return (
      <span
        className={`flex items-center gap-2 text-muted/40 cursor-not-allowed select-none ${className}`}
        title={`Add your ${label} link in SOCIAL`}
      >
        {icon} {label}
      </span>
    )
  }
  const isMail = href.startsWith("mailto:")
  return (
    <Magnetic>
      <a
        href={href}
        {...(!isMail ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`flex items-center gap-2 hover:text-accent transition-colors ${className}`}
      >
        {icon} {label}
      </a>
    </Magnetic>
  )
}
