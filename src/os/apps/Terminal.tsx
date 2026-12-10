import { useEffect, useRef, useState } from "react"
import { profile, projects, SOCIAL, TECH_CATEGORIES } from "../../data"
import { runCommand, type TerminalContext } from "../terminal"
import type { AppProps } from "../apps"

const ctx: TerminalContext = {
  name: profile.name,
  title: profile.title,
  bio: profile.bio.join("\n\n"),
  projects: projects.map(({ slug, title, summary, tech }) => ({ slug, title, summary, tech })),
  skills: TECH_CATEGORIES.map((c) => ({ label: c.label, items: c.items.map((i) => i.name) })),
  email: SOCIAL.email,
  github: SOCIAL.github,
}

const PROMPT = `${profile.shortName.toLowerCase()}@portfolio:~$`
const WELCOME = [`Welcome to ${profile.shortName}'s portfolio terminal.`, "Type 'help' to see what you can do.", ""]

export const Terminal = ({ open }: AppProps) => {
  const [lines, setLines] = useState<string[]>(WELCOME)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1) // -1 = not browsing history
  const inputRef = useRef<HTMLInputElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  // Scroll the window's content area, not scrollIntoView (that can also scroll the desktop behind it).
  useEffect(() => {
    const scroller = rootRef.current?.parentElement
    if (scroller) scroller.scrollTop = scroller.scrollHeight
  }, [lines])

  const submit = () => {
    const result = runCommand(input, ctx)
    setLines((l) => (result.clear ? [] : [...l, `${PROMPT} ${input}`, ...result.lines]))
    if (input.trim()) setHistory((h) => [input, ...h])
    setInput("")
    setCursor(-1)
    if (result.open) open(result.open)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit()
    else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault()
      const next = Math.min(Math.max(cursor + (e.key === "ArrowUp" ? 1 : -1), -1), history.length - 1)
      setCursor(next)
      setInput(next === -1 ? "" : history[next])
    }
  }

  return (
    <div ref={rootRef} className="min-h-full bg-[#300a24] p-3 font-mono text-sm text-[#eeeeec]" onClick={() => inputRef.current?.focus()}>
      <div aria-live="polite">
        {lines.map((l, i) => (
          <pre key={i} className="whitespace-pre-wrap break-words font-mono">{l || " "}</pre>
        ))}
      </div>
      <div className="flex gap-2">
        <span className="flex-shrink-0 font-bold text-[#8ae234]">{PROMPT}</span>
        <input
          ref={inputRef}
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          className="flex-1 bg-transparent caret-[#eeeeec] outline-none focus-visible:outline-none"
        />
      </div>
    </div>
  )
}
