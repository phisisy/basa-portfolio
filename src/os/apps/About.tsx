import { TbArrowRight, TbArrowUpRight, TbBrandGithub, TbFolder, TbMail, TbMapPin, TbTerminal2 } from "react-icons/tb"
import { profile, projects, SOCIAL } from "../../data"
import { navigate } from "../../lib/router"
import type { AppProps } from "../apps"

export const About = ({ open }: AppProps) => {
  const showProjects = () => {
    open("projects")
    navigate("/projects")
  }

  return (
    <div className="about-app">
      <section className="about-hero" aria-label="Introduction">
        <div className="about-intro">
          <p className="app-path"><TbTerminal2 aria-hidden /> ~/about</p>
          <h2 className="about-name">{profile.name}<span>.</span></h2>
          <p className="about-role">{profile.title}</p>
          <p className="about-tagline">{profile.tagline}</p>
          <div className="about-actions">
            <button type="button" className="primary-action" onClick={showProjects}>
              <TbFolder aria-hidden /> View projects <TbArrowRight aria-hidden />
            </button>
            <button type="button" className="secondary-action" onClick={() => open("contact")}>
              <TbMail aria-hidden /> Get in touch
            </button>
          </div>
        </div>
        <figure className="about-portrait">
          <img src={profile.image} alt={profile.name} />
          <figcaption><TbMapPin aria-hidden /> {profile.location}</figcaption>
        </figure>
      </section>

      <section className="about-projects" aria-labelledby="featured-heading">
        <div className="about-projects-header">
          <h3 id="featured-heading"><TbFolder aria-hidden /> Selected projects</h3>
          <button type="button" className="text-action" onClick={showProjects}>
            All projects <TbArrowUpRight aria-hidden />
          </button>
        </div>
        <ul className="about-project-list">
          {projects.map((project) => (
            <li key={project.slug}>
              <button type="button" className="about-project" onClick={() => { open("projects"); navigate("/projects/" + project.slug) }}>
                {project.image && <img src={project.image} alt="" />}
                <span>
                  <strong>{project.title}</strong>
                  <small>{project.tags.join(" / ")}</small>
                  <span className="about-project-summary">{project.summary}</span>
                </span>
                <TbArrowUpRight className="project-arrow" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="about-footer">
        <details className="about-bio">
          <summary>More about me</summary>
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>{profile.highlights.join(" · ")}</p>
        </details>
        {SOCIAL.github && <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer"><TbBrandGithub aria-hidden /> GitHub</a>}
      </div>
    </div>
  )
}
