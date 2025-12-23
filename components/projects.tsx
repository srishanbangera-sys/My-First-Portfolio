import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Smart Attendance System",
    description:
      "An automatic smart attendance system using facial recognition to mark attendance and check attendance percentages. Built with React, TensorFlow, MongoDB, and OpenCV.",
    technologies: ["React", "TensorFlow", "MongoDB", "OpenCV"],
    featured: true,
  },
  {
    title: "Gym Injury Prediction System",
    description:
      "AI-powered system to predict gym-related injuries and identify safe exercise postures using predictive analytics and machine learning.",
    technologies: ["Python", "Machine Learning", "AI"],
  },
  {
    title: "AI-Assisted Medical Virtual Assistant",
    description:
      "Developed during AI Innovation 2025 Hackathon. Virtual assistant for doctors to help with patient management and quick medical information retrieval.",
    technologies: ["AI", "React", "Python"],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Projects</h2>
            <p className="text-lg text-muted-foreground">Building innovative solutions through code and creativity</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card
                key={project.title}
                className={`p-6 space-y-4 hover:border-accent transition-all ${project.featured ? "md:col-span-2" : ""
                  }`}
              >
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
