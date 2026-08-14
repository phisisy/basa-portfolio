import { useState } from "react"
import { SOCIAL } from "../../config/social"
import { Magnetic } from "../ui/Magnetic"
import { RevealText } from "../ui/RevealText"
import { FadeIn } from "../ui/FadeIn"
import { SocialLink } from "../ui/SocialLink"
import { ArrowUpRight, FacebookIcon, GithubIcon, MailIcon } from "../ui/Icons"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", building: "", message: "" })
  const [emailError, setEmailError] = useState("")
  const [status, setStatus] = useState<"idle" | "opening" | "opened">("idle")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!EMAIL_PATTERN.test(form.email)) {
      setEmailError("Enter a valid email address.")
      return
    }
    setEmailError("")

    if (!SOCIAL.email) return

    setStatus("opening")
    const subject = encodeURIComponent(`Project inquiry from ${form.name || "your site"}`)
    const bodyLines = [
      form.building ? `What they're looking to build: ${form.building}` : "",
      "",
      form.message,
      "",
      `— ${form.name}`,
      form.email,
    ].filter(Boolean)
    const body = encodeURIComponent(bodyLines.join("\n"))
    window.location.href = `mailto:${SOCIAL.email}?subject=${subject}&body=${body}`
    // There's no backend here to confirm delivery — this only confirms the
    // mail client was handed off to. We say exactly that, not "message sent".
    window.setTimeout(() => setStatus("opened"), 600)
  }

  return (
    <section
      id="contact"
      className="py-32 md:py-48 px-6 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[600px] bg-accent-soft rounded-full mix-blend-multiply filter blur-[120px] opacity-50 -z-10 animate-blob motion-reduce:animate-none"></div>

      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
          <RevealText>HAVE A PROJECT</RevealText>
          <RevealText>IN MIND?</RevealText>
        </h2>
        <FadeIn delay={0.2}>
          <p className="text-xl md:text-2xl text-muted mb-16 font-light">
            Tell me what you're building — I'd love to hear about it.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <form onSubmit={handleSubmit} className="text-left space-y-5 mb-16">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-xs font-bold tracking-widest text-muted uppercase mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-shadow"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-bold tracking-widest text-muted uppercase mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? "email-error" : undefined}
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value })
                    if (emailError) setEmailError("")
                  }}
                  className={`w-full rounded-xl border bg-card px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-shadow ${
                    emailError ? "border-red-400" : "border-border"
                  }`}
                  placeholder="you@example.com"
                />
                {emailError && (
                  <p id="email-error" className="mt-2 text-xs text-red-500">
                    {emailError}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="building" className="block text-xs font-bold tracking-widest text-muted uppercase mb-2">
                What are you looking to build?
              </label>
              <input
                id="building"
                type="text"
                value={form.building}
                onChange={(e) => setForm({ ...form, building: e.target.value })}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-shadow"
                placeholder="A website, an app, a system..."
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-bold tracking-widest text-muted uppercase mb-2">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-shadow resize-none"
                placeholder="Tell me a bit more..."
              />
            </div>
            <Magnetic>
              <button
                type="submit"
                disabled={status === "opening" || !SOCIAL.email}
                className="flex items-center gap-2 rounded-full bg-foreground text-white px-8 py-4 font-medium transition-colors hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-foreground"
              >
                {status === "opening" ? "Opening…" : "Send Message"} <ArrowUpRight />
              </button>
            </Magnetic>
            <p className="text-xs text-muted/70" role="status">
              {status === "opened"
                ? "Your email client should now be open with this message pre-filled — send it from there."
                : SOCIAL.email
                  ? "This opens your email client to send the message directly."
                  : "Email isn't connected yet — reach out via GitHub or Facebook below in the meantime."}
            </p>
          </form>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="flex flex-wrap justify-center gap-8 text-lg font-medium">
            <SocialLink href={SOCIAL.email ? `mailto:${SOCIAL.email}` : ""} icon={<MailIcon />} label="Email" />
            <SocialLink href={SOCIAL.github} icon={<GithubIcon />} label="GitHub" />
            <SocialLink href={SOCIAL.facebook} icon={<FacebookIcon />} label="Facebook" />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
