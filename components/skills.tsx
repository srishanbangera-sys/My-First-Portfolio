import { Card } from "@/components/ui/card"
import { Code, Globe, Database, Wrench } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["C", "Python", "Java", "JavaScript"],
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["HTML", "CSS", "React", "Next.js", "Node.js", "Bootstrap"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "TensorFlow", "OpenCV"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 border-t border-border bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Technical Skills</h2>
            <p className="text-lg text-muted-foreground">A comprehensive toolkit for building modern applications</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category) => (
              <Card key={category.title} className="p-6 space-y-4 hover:border-accent transition-colors">
                <div className="space-y-3">
                  <category.icon className="h-8 w-8 text-accent" />
                  <h3 className="font-semibold text-lg">{category.title}</h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-center">Soft Skills</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Project Management",
                "Effective Communication",
                "Critical Thinking",
                "Problem Solving",
                "Team Collaboration",
              ].map((skill) => (
                <span key={skill} className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
