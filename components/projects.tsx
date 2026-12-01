import { Plus } from "lucide-react"
import { asset, projects } from "@/lib/portfolio"

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="work-title">
      <div className="section-heading"><h2 id="work-title">Selected projects<i>.</i></h2><span className="section-meta">Engineering work</span></div>
      <div className="projects-grid">
        {projects.map(project => (
          <article key={project.title} className="project-card">
            <div className="project-image">
              <img loading="lazy" decoding="async" src={asset("images/" + project.image + ".webp")} width="620" height="400" alt=""/>
              {project.status && <span className="status">{project.status}</span>}
            </div>
            <div className="project-copy">
              <p className="eyebrow">{project.field}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <details><summary><span>Project details</span><Plus size={16}/></summary>
                <p>{project.detail}</p><ul className="chips">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
