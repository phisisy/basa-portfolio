// Terminal command parser. Pure: content arrives via ctx, so os.check.ts can run it in Node.
import { APP_IDS, isAppId, type AppId } from "./windows.ts"

export type TerminalContext = {
  name: string
  title: string
  bio: string
  projects: { slug: string; title: string; summary: string; tech: string[] }[]
  skills: { label: string; items: string[] }[]
  email: string
  github: string
}

export type CommandResult = { lines: string[]; open?: AppId; clear?: boolean }

const HELP = [
  "Available commands:",
  "  help                 show this list",
  "  whoami               who runs this machine",
  "  ls [projects]        list files",
  "  cat <file>           print a file, e.g. cat about.txt",
  "  projects             list my projects",
  "  skills               list my tech stack",
  "  open <app>           open an app: " + APP_IDS.join(", "),
  "  contact              how to reach me",
  "  clear                clear the screen",
]

export function runCommand(input: string, ctx: TerminalContext): CommandResult {
  const [cmd = "", ...args] = input.trim().split(/\s+/).filter(Boolean)
  const arg = args.join(" ")

  const about = () => [`${ctx.name} — ${ctx.title}`, "", ctx.bio]
  const skills = () => ctx.skills.map((c) => `${c.label.padEnd(12)} ${c.items.join(", ")}`)
  const contact = () => [`email   ${ctx.email || "(not set)"}`, `github  ${ctx.github || "(not set)"}`]
  const projectList = () => ctx.projects.map((p) => `${p.slug.padEnd(16)} ${p.summary}`)

  switch (cmd.toLowerCase()) {
    case "":
      return { lines: [] }
    case "help":
      return { lines: HELP }
    case "whoami":
      return { lines: [`${ctx.name} — ${ctx.title}`] }
    case "clear":
      return { lines: [], clear: true }
    case "projects":
      return { lines: [...projectList(), "", "Tip: cat projects/<name>, or open projects"] }
    case "skills":
      return { lines: skills() }
    case "contact":
      return { lines: contact(), open: "contact" }
    case "ls":
      if (!arg) return { lines: ["about.txt  skills.txt  contact.txt  projects/"] }
      if (arg.replace(/\/$/, "") === "projects") return { lines: [ctx.projects.map((p) => p.slug).join("  ")] }
      return { lines: [`ls: cannot access '${arg}': No such file or directory`] }
    case "cat": {
      if (!arg) return { lines: ["cat: missing file operand. Try: cat about.txt"] }
      if (arg === "about.txt") return { lines: about() }
      if (arg === "skills.txt") return { lines: skills() }
      if (arg === "contact.txt") return { lines: contact() }
      const p = ctx.projects.find((p) => `projects/${p.slug}` === arg.replace(/\/$/, ""))
      if (p) return { lines: [p.title, p.summary, `tech: ${p.tech.join(", ")}`] }
      if (arg.replace(/\/$/, "") === "projects") return { lines: ["cat: projects: Is a directory"] }
      return { lines: [`cat: ${arg}: No such file or directory`] }
    }
    case "open": {
      const id = arg.toLowerCase()
      if (isAppId(id)) return { lines: [`Opening ${id}...`], open: id }
      return { lines: [`open: unknown app '${arg}'. Apps: ${APP_IDS.join(", ")}`] }
    }
    default:
      return { lines: [`${cmd}: command not found. Type 'help' for a list of commands.`] }
  }
}
