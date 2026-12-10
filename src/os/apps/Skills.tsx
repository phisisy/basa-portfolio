import { TbCode, TbSparkles } from "react-icons/tb"
import { TECH_CATEGORIES } from "../../data"

export const Skills = () => (
  <div className="skills-app">
    <header className="app-intro">
      <p className="app-path"><TbCode aria-hidden /> ~/skills</p>
      <h2>Skills & tools</h2>
    </header>
    {TECH_CATEGORIES.map((category) => (
      <section key={category.label} className="skills-category">
        <h3>{category.label === "AI TOOLS & MODELS" && <TbSparkles aria-hidden />} {category.label}</h3>
        <ul>
          {category.items.map(({ name, Icon, color }) => (
            <li key={name}>
              <span className="skill-icon" style={{ color }}><Icon aria-hidden size={22} /></span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)
