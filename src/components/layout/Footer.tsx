import { SOCIAL } from "../../config/social"
import { SocialLink } from "../ui/SocialLink"
import { FacebookIcon, GithubIcon, MailIcon } from "../ui/Icons"

export const Footer = () => {
  return (
    <footer className="border-t border-border px-6 py-12 bg-white">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="font-display text-2xl font-bold">BHILL.</div>
          <div className="text-muted text-lg font-medium text-center">
            Full-Stack &amp; Mobile Developer — building digital products.
          </div>
          <div className="flex gap-6 font-medium text-sm">
            <SocialLink href={SOCIAL.github} icon={<GithubIcon />} label="GitHub" />
            <SocialLink href={SOCIAL.facebook} icon={<FacebookIcon />} label="Facebook" />
            <SocialLink href={SOCIAL.email ? `mailto:${SOCIAL.email}` : ""} icon={<MailIcon />} label="Email" />
          </div>
        </div>

        <div className="text-center text-muted text-sm border-t border-border pt-8">
          © 2026 Bhill Gerard Baynosa Basa. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
