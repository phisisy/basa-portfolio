import { FadeIn } from "../ui/FadeIn"
import { SectionHeading } from "../ui/SectionHeading"
import { AiIcon, BackendIcon, BusinessSystemsIcon, MobileIcon, WebDevIcon } from "../ui/Icons"

// Framed around what I can deliver, not just which technologies I've
// studied — each one is backed by an actual project (CampusCare, Drip
// Coffee) rather than a claimed capability with no evidence behind it.
const services = [
  {
    title: "Websites & Web Apps",
    desc: "I build responsive websites, landing pages, and custom web applications with React and TypeScript.",
    icon: <WebDevIcon />,
  },
  {
    title: "Business Systems",
    desc: "I build ordering, booking, and management systems tailored to a specific workflow — like Drip Coffee's ordering platform.",
    icon: <BusinessSystemsIcon />,
  },
  {
    title: "Mobile Applications",
    desc: "I build cross-platform mobile applications with Flutter, from UI to backend integration.",
    icon: <MobileIcon />,
  },
  {
    title: "Backend Systems",
    desc: "I build REST APIs, authentication, and database-driven backends using PHP, MySQL, and Firebase.",
    icon: <BackendIcon />,
  },
  {
    title: "AI-Powered Features",
    desc: "I integrate AI assistants and chatbots into applications — like CampusCare's first aid assistant and Drip Coffee's ordering chatbot.",
    icon: <AiIcon />,
  },
]

export const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading>WHAT I CAN BUILD</SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="p-8 rounded-2xl bg-card border border-border group hover:border-accent transition-colors hover:shadow-xl hover:-translate-y-2 duration-500 h-full">
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-accent-soft text-foreground group-hover:text-accent group-hover:scale-110 transition-all">
                  {service.icon}
                </div>
                <h3 className="font-display text-xl font-bold mb-3">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed">{service.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
