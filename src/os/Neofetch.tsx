import { TbArrowRight, TbBrandUbuntu, TbCheck, TbCopy } from "react-icons/tb"
import { certifications, profile, projects, SOCIAL } from "../data"
import { useCopy } from "../lib/useCopy"
import type { AppId } from "./windows"

// A `neofetch` printout about Bhill instead of the computer: the 10-second summary a recruiter
// sees on the empty desktop. Every value comes from src/data, so it can't drift from the apps.
const NEOFETCH_COLORS = ["#2c2430", "#e95420", "#8ae234", "#fce94f", "#729fcf", "#ad7fa8", "#34e2e2", "#eeeeec"]

export const Neofetch = ({ open }: { open: (id: AppId, from?: Element) => void }) => {
  const { copied, copy } = useCopy()
  const cert = certifications[0]
  const host = `${profile.shortName.toLowerCase()}@portfolio`
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Name", value: profile.name },
    { label: "Role", value: profile.title },
    { label: "Location", value: profile.location.replace(/^Based in (the )?/, "") },
    { label: "Stack", value: profile.stack.join(" · ") },
    {
      label: "Projects",
      value: <button type="button" onClick={(e) => open("projects", e.currentTarget)}>{projects.map((p) => p.title).join(", ")}</button>,
    },
    ...(cert ? [{
      label: "Cert",
      value: <button type="button" onClick={(e) => open("certifications", e.currentTarget)}>{cert.issuer} {cert.title.replace("National Certificate II", "NC II")}</button>,
    }] : []),
    { label: "Status", value: <span className="neofetch-status"><i aria-hidden /> {profile.availability}</span> },
  ]

  return (
    <section className="neofetch" aria-label={`About ${profile.shortName}, in brief`}>
      <TbBrandUbuntu className="neofetch-logo" aria-hidden />
      <div className="neofetch-info">
        <p className="neofetch-prompt" aria-hidden><span>{host}</span>:~$ neofetch</p>
        <p className="neofetch-host">{host}</p>
        <div className="neofetch-rule" aria-hidden>{"─".repeat(host.length + 6)}</div>
        <dl>
          {rows.map((row) => (
            <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
          ))}
        </dl>
        <div className="neofetch-colors" aria-hidden>
          {NEOFETCH_COLORS.map((color) => <i key={color} style={{ background: color }} />)}
        </div>
        <div className="neofetch-actions">
          <button type="button" className="primary-action" onClick={(e) => open("projects", e.currentTarget)}>
            View projects <TbArrowRight aria-hidden />
          </button>
          {SOCIAL.email && (
            <button type="button" className="secondary-action" onClick={() => copy("email", SOCIAL.email)}>
              {copied?.ok ? <TbCheck aria-hidden /> : <TbCopy aria-hidden />}
              {copied ? (copied.ok ? "Copied!" : "Copy failed") : "Copy email"}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
