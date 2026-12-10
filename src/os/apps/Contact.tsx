import { TbBriefcase, TbCheck, TbCode, TbCopy, TbMessageCircle } from "react-icons/tb"
import { SOCIAL } from "../../data"
import { SocialLink } from "../../components/ui/SocialLink"
import { FacebookIcon, GithubIcon } from "../../components/ui/Icons"
import { useCopy } from "../../lib/useCopy"

// One click opens the visitor's mail app with the email already written; they only press Send.
const QUICK_EMAILS = [
  {
    Icon: TbBriefcase,
    label: "Interview or job offer",
    subject: "Opportunity for Bhill",
    body: "Hi Bhill,\n\nI saw your portfolio and we'd like to talk with you about a role at our company.\n\nAre you available for a short call this week?\n\n",
  },
  {
    Icon: TbCode,
    label: "Freelance project",
    subject: "Project inquiry",
    body: "Hi Bhill,\n\nI'd like to build: \n\nTimeline / budget: \n\n",
  },
  {
    Icon: TbMessageCircle,
    label: "Just saying hi",
    subject: "Hello from your portfolio",
    body: "Hi Bhill,\n\n",
  },
]

const mailto = (subject: string, body: string) =>
  `mailto:${SOCIAL.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const Contact = () => {
  const { copied, copy } = useCopy()
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Let's talk</h1>
      <p className="mb-5 text-muted">No forms. Pick one below. It takes one click.</p>

      {SOCIAL.email ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-card p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted">Email</p>
              <p className="select-all font-mono">{SOCIAL.email}</p>
            </div>
            <button type="button" className="primary-action" onClick={() => copy("email", SOCIAL.email)}>
              {copied?.ok ? <TbCheck aria-hidden="true" /> : <TbCopy aria-hidden="true" />}
              {copied ? (copied.ok ? "Copied!" : "Copy failed. Select it instead") : "Copy email"}
            </button>
          </div>

          <h2 className="mb-2 mt-6 text-xs font-bold uppercase tracking-widest text-muted">Or send a ready-made email</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {QUICK_EMAILS.map(({ Icon, label, subject, body }) => (
              <a key={label} href={mailto(subject, body)} className="secondary-action justify-start py-3">
                <Icon aria-hidden="true" /> {label}
              </a>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">Opens your email app with the message already written. Just press Send.</p>
        </>
      ) : (
        <p className="text-muted">Email isn't connected yet. Reach out on GitHub or Facebook below.</p>
      )}

      <div className="mt-6 flex flex-wrap gap-6 border-t border-border pt-4 text-sm text-muted">
        <SocialLink href={SOCIAL.github} icon={<GithubIcon />} label="GitHub" />
        <SocialLink href={SOCIAL.facebook} icon={<FacebookIcon />} label="Facebook" />
      </div>
    </div>
  )
}
