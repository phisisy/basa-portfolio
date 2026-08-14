import type { ReactNode } from "react"

export const Badge = ({ children }: { children: ReactNode }) => (
  <span className="px-4 py-2 rounded-full border border-border text-sm font-medium bg-white">
    {children}
  </span>
)
