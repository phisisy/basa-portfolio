import { useState } from "react"
import { TbCheck, TbCopy, TbExternalLink, TbEye, TbMail } from "react-icons/tb"
import { certifications } from "../../data"
import { Lightbox } from "../../components/ui/Lightbox"
import { useCopy } from "../../lib/useCopy"
import type { AppProps } from "../apps"

export const Certifications = ({ open }: AppProps) => {
  const [viewing, setViewing] = useState<string | null>(null)
  const { copied, copy } = useCopy()
  return (
    <div className="p-6 space-y-4">
      {certifications.map((c) => (
        <article key={c.title} className="flex flex-col gap-4 rounded-xl bg-card p-4 sm:flex-row">
          {c.image && (
            <button type="button" onClick={() => setViewing(c.image!)} className="flex-shrink-0" aria-label={`View ${c.title} certificate full size`}>
              <img src={c.image} alt="" className="h-32 w-44 rounded-lg object-cover hover:opacity-90" />
            </button>
          )}
          <div className="space-y-1">
            <h2 className="font-bold">{c.title}</h2>
            <p className="text-sm text-accent">{c.issuer}</p>
            <p className="text-sm text-muted">{c.note}</p>
            {c.credentialId && <p className="font-mono text-xs text-muted">Credential ID: {c.credentialId}</p>}
            <div className="flex flex-wrap gap-2 pt-3">
              {c.image && (
                <button type="button" className="primary-action" onClick={() => setViewing(c.image!)}>
                  <TbEye aria-hidden="true" /> View certificate
                </button>
              )}
              {c.credentialId && (
                <button type="button" className="secondary-action" onClick={() => copy(c.title, c.credentialId!)}>
                  {copied?.key === c.title && copied.ok ? <TbCheck aria-hidden="true" /> : <TbCopy aria-hidden="true" />}
                  {copied?.key === c.title ? (copied.ok ? "Copied!" : "Copy failed") : "Copy credential ID"}
                </button>
              )}
              {c.verificationUrl && (
                <a href={c.verificationUrl} target="_blank" rel="noopener noreferrer" className="secondary-action">
                  <TbExternalLink aria-hidden="true" /> Verify
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4">
        <p className="text-sm text-muted">Need the original copy for your hiring process? Just ask.</p>
        <button type="button" className="secondary-action" onClick={() => open("contact")}>
          <TbMail aria-hidden="true" /> Contact me
        </button>
      </div>
      <Lightbox src={viewing ?? ""} alt="Certificate" open={viewing !== null} onClose={() => setViewing(null)} />
    </div>
  )
}
