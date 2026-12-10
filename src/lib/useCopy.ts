import { useState } from "react"

// Copy text to the clipboard and remember which item was copied (or that it failed) for ~2s.
export const useCopy = () => {
  const [copied, setCopied] = useState<{ key: string; ok: boolean } | null>(null)
  const copy = async (key: string, text: string) => {
    let ok = true
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      ok = false // e.g. clipboard blocked; the caller shows the text so it can be selected by hand
    }
    setCopied({ key, ok })
    window.setTimeout(() => setCopied((c) => (c?.key === key ? null : c)), 2000)
  }
  return { copied, copy }
}
