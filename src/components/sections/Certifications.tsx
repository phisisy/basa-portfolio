import { useState } from "react"
import { certifications } from "../../data/certifications"
import { FadeIn } from "../ui/FadeIn"
import { SectionHeading } from "../ui/SectionHeading"
import { Lightbox } from "../ui/Lightbox"

export const Certifications = () => {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  return (
    <section id="certifications" className="py-24 md:py-32 px-6 bg-white/50">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading>CERTIFICATIONS &amp; CREDENTIALS</SectionHeading>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl">
          {certifications.map((cert) => (
            <FadeIn key={cert.title}>
              <div className="group rounded-2xl bg-card border border-border h-full overflow-hidden hover:border-accent hover:shadow-lg transition-all duration-300">
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setLightboxSrc(cert.image!)}
                    aria-label={`View ${cert.title} certificate full size`}
                    className="block w-full aspect-[4/3] overflow-hidden bg-gray-50 border-b border-border cursor-zoom-in"
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      draggable={false}
                    />
                  </button>
                )}
                <div className="p-8">
                  <div className="text-xs font-bold tracking-widest text-accent uppercase mb-3">
                    {cert.issuer}
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-muted text-sm mb-1">{cert.note}</p>
                  {cert.credentialId && (
                    <p className="text-muted/70 text-xs">
                      Certificate No. {cert.credentialId}
                    </p>
                  )}
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-xs font-semibold text-accent hover:underline"
                    >
                      Verify credential ↗
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {certifications.map(
        (cert) =>
          cert.image && (
            <Lightbox
              key={cert.title}
              src={cert.image}
              alt={`${cert.title} certificate, full size`}
              open={lightboxSrc === cert.image}
              onClose={() => setLightboxSrc(null)}
            />
          ),
      )}
    </section>
  )
}
