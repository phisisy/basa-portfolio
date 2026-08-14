import campusCareThumb from "../assets/images/campuscare-thumbnail.webp"
import dripCoffeeThumb from "../assets/images/dripcoffee-thumbnail.webp"

export type Project = {
  id: string
  /** URL-safe identifier used for the shareable /projects/:slug route. */
  slug: string
  title: string
  category: string
  meta: string
  summary: string
  problem: string
  solution: string
  features: string[]
  tech: string[]
  image?: string
  link: string
  github: string
  // Marks the project shown with extra visual weight (a "Featured" badge)
  // on the card and in the case-study modal. Set on the strongest project
  // only — do not set on more than one at a time.
  featured?: boolean
  // Filter tags used on the /projects grid ("All" is derived automatically).
  // Keep this to real categories the project actually fits — "Web",
  // "Mobile", "AI", "Other".
  tags: string[]
  // Optional short technical-highlight callouts for the case study. Each
  // must restate something already established in `features`/`architecture`
  // — this is a presentation layer, not a place to introduce new claims.
  highlights?: { title: string; detail: string }[]
  // Shown in the case study's Links section when there's no live/GitHub
  // link to show — e.g. "Private / Campus Deployment". Never a fabricated
  // URL standing in for a real one.
  deploymentNote?: string
  // Case-study-only fields, shown in the project detail modal. Kept grounded
  // in the same feature/tech facts declared above — nothing here introduces
  // a feature, metric, or event that isn't already established on the
  // project itself.
  goal: string
  architecture: string[]
  challenges: string
  result: string
  role: string
  // Short version of `role` for card-front scanability, e.g.
  // "Full-Stack & Mobile Developer" — `role` itself is a full sentence
  // meant for the case-study page.
  roleTitle: string
  lessons: string
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "campuscare",
    title: "CampusCare",
    category: "FULL-STACK • MOBILE • REAL-TIME",
    meta: "2026 • University Thesis Project",
    tags: ["Mobile", "Web", "AI"],
    summary: "Real-time emergency medical alert platform designed for university campuses.",
    problem:
      "University campuses often lack a fast, reliable way for students to report medical emergencies and get the right help to the right place quickly.",
    solution:
      "A Flutter mobile app that lets students send an SOS alert in one tap, share their exact location, and stay connected to campus responders — backed by a PHP/MySQL API and Firebase for real-time updates, with an on-device AI First Aid Assistant for guidance while help is on the way.",
    features: [
      "One-tap SOS emergency alerts",
      "Real-time location sharing",
      "Emergency status tracking",
      "Responder/admin dashboard",
      "Secure student authentication",
      "AI First Aid Assistant (local Ollama/Qwen3 model)",
      "Medical info profile with blood type and emergency contacts",
    ],
    tech: ["Flutter", "Dart", "PHP", "MySQL", "Firebase"],
    image: campusCareThumb,
    link: "",
    github: "",
    featured: true,
    highlights: [
      { title: "Real-Time Communication", detail: "SOS status and location updates sync live across the Flutter app and Firebase." },
      { title: "REST API", detail: "PHP REST API handles authentication, student records, and emergency data." },
      { title: "Database Design", detail: "MySQL schema for students, emergency contacts, and medical profiles including blood type." },
      { title: "AI Integration", detail: "On-device AI First Aid Assistant running a local Ollama/Qwen3 model." },
    ],
    deploymentNote: "Private / Campus Deployment",
    goal:
      "Give students a fast, one-tap way to report a medical emergency and get campus responders the information they need — location, status, and student identity — without friction.",
    architecture: ["Flutter mobile app", "PHP REST API", "MySQL database", "Firebase (real-time updates & auth)"],
    challenges:
      "Keeping SOS status and location updates in sync in real time across the Flutter client, the PHP API, and Firebase, while keeping the flow simple enough to use under pressure. Building a consistent design system (shared colors, type styles, and animated screen transitions) across a dozen screens also meant refactoring shared UI as the app grew.",
    result:
      "A working end-to-end SOS flow: a student can trigger an alert from the mobile app, share live location, and have it tracked through to a responder/admin dashboard, with authentication handled by student ID and a local AI assistant available for first aid guidance.",
    role: "Solo developer — designed and built the Flutter app, the PHP/MySQL API, the Firebase integration, and the AI First Aid Assistant.",
    roleTitle: "Full-Stack & Mobile Developer",
    lessons:
      "Building CampusCare's real-time SOS flow taught me how to keep state in sync across a mobile client, a REST API, and a real-time backend — and how much a small, well-organized design system (shared colors, text styles, and reusable animated components) speeds up building new screens later.",
  },
  {
    id: "02",
    slug: "drip-coffee",
    title: "Drip Coffee",
    category: "FULL-STACK • WEB • AI CHATBOT",
    meta: "2026 • Independent Project",
    tags: ["Web", "AI"],
    summary: "Online coffee ordering system with an AI-powered assistant.",
    problem:
      "Small coffee shops often rely on manual, in-person ordering, with no easy way for customers to browse the menu or get quick answers online.",
    solution:
      "A full-stack web ordering platform with a complete digital menu and order management, plus an AI-powered chatbot that helps customers navigate the menu and answer product questions. Built independently from design to deployment.",
    features: [
      "Complete digital menu with categories",
      "Order management system",
      "AI-powered chatbot for product inquiries",
      "Responsive, mobile-friendly ordering flow",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "AI Chatbot"],
    image: dripCoffeeThumb,
    link: "https://dripcoffee.free.nf/?i=1",
    github: "",
    highlights: [
      { title: "REST-Style Backend", detail: "PHP endpoints handle the menu, cart, and order management." },
      { title: "Database", detail: "MySQL schema for products, categories, and orders." },
      { title: "AI Integration", detail: "An AI chatbot answers customer questions about the menu directly on the site." },
    ],
    goal:
      "Give a small coffee shop a real online ordering presence — a digital menu customers can browse and order from without needing to ask staff every question in person.",
    architecture: ["JavaScript/PHP frontend", "PHP backend", "MySQL database", "AI chatbot layer for menu Q&A"],
    challenges:
      "Designing, building, and deploying the full ordering system and the AI chatbot independently, end-to-end, without a team.",
    result:
      "A deployed, working ordering site with a categorized digital menu, order management, and an AI chatbot that answers product questions for customers.",
    role: "Solo developer — designed and built the frontend, the PHP backend, the database, and the AI chatbot integration end-to-end.",
    roleTitle: "Full-Stack Developer",
    lessons:
      "Shipping Drip Coffee solo, from database design to deployment, taught me how much groundwork (validation, error states, structuring the menu data) goes into an ordering flow that looks simple from the outside.",
  },
]
