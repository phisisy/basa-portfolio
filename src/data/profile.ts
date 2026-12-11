import profileImage from "../assets/images/profile-bhill.webp"

// Personal copy moved out of the old Hero/About/Experience sections so the
// desktop apps and the Terminal read the same facts.
export const profile = {
  name: "Bhill Gerard Baynosa Basa",
  shortName: "Bhill",
  title: "Computer Science Student & Full-Stack Developer",
  location: "Based in the Philippines",
  availability: "Available for freelance projects & internship opportunities",
  image: profileImage,
  tagline:
    "I build full-stack web and mobile apps with React, Flutter, PHP and MySQL, like a one-tap emergency SOS app for university students and a coffee ordering site with an AI chatbot.",
  bio: [
    "I'm a Computer Science student who builds practical, working software — web apps, mobile apps, backend systems, and AI-powered features. I focus on understanding the actual problem first, then design, build, test, and refine the solution — I care as much about how something works as how it looks.",
    "Right now I'm deepening my skills in full-stack development and Flutter, and I'm looking for freelance projects, internships, and collaborations where I can build real products for real people.",
  ],
  stack: ["React", "Flutter", "PHP", "MySQL"],
  highlights: ["Problem Solver", "Full-Stack Developer", "UI/UX Enthusiast", "Continuous Learner"],
}

export type ExperienceEntry = { when: string; title: string; detail: string; points?: string[]; tags?: string[] }

export const experience: ExperienceEntry[] = [
  {
    when: "2026 — Present",
    title: "Computer Science Student",
    detail: "Gordon College — focused on software engineering, web development, databases, and UI/UX.",
    tags: ["Web Development", "Software Engineering", "Databases", "UI/UX"],
  },
  {
    when: "Independent Developer",
    title: "Building Real Projects",
    detail: "Designing and building personal, academic, and experimental software — across web, mobile, backend, and AI integrations.",
    points: [
      "Designed responsive interfaces with React and Flutter",
      "Developed REST APIs with PHP",
      "Designed relational databases in MySQL",
      "Built and shipped a Flutter mobile application",
      "Integrated Firebase for auth and real-time data",
      "Implemented AI-powered features (chatbot, first aid assistant)",
    ],
  },
  { when: "Now", title: "Building. Learning. Improving.", detail: "" },
]
