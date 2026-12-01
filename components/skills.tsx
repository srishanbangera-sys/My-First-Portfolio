import { Braces, CircuitBoard, Database, GitFork, Network, PanelsTopLeft } from "lucide-react"
import { skills } from "@/lib/portfolio"
const icons = [Braces, PanelsTopLeft, Database, CircuitBoard, Network, GitFork]

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="section-heading"><h2 id="skills-title">Technical skills<i>.</i></h2></div>
      <div className="skills-grid">
        {skills.map(([group, tools], index) => {
          const Icon = icons[index]
          return <div className="skill-group" key={group}>
            <Icon size={23} aria-hidden="true"/><h3>{group}</h3>
            <ul className="chips">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </div>
        })}
      </div>
    </section>
  )
}
