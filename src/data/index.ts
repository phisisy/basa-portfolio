// Central export of every piece of portfolio content. The site's own
// sections import directly from the individual files below, but this
// barrel exists so any future feature that needs "everything about the
// portfolio" (e.g. a Bhill AI assistant answering questions about
// projects/skills/experience/certifications) has exactly one place to pull
// from — not a second, hand-maintained copy of the same facts.
export { projects, type Project } from "./projects"
export { certifications, type Certification } from "./certifications"
export { TECH_CATEGORIES } from "./skills"
export { profile, experience, type ExperienceEntry } from "./profile"
export { SOCIAL } from "../config/social"
