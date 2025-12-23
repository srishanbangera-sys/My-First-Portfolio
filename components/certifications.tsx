import { Card } from "@/components/ui/card"
import { Award } from "lucide-react"
import { title } from "process"

const certifications = [
  {
    title: "Ethical Hacking Fundamentals",
    issuer: "Professional Certification",
    description: "Comprehensive training in cybersecurity principles and ethical hacking techniques",
  },
  {
    title: "Full Stack Development",
    issuer: "Professional Certification",
    description: "Complete web development training covering frontend and backend technologies",
  },
  {
    title: "Data Visualization with Python",
    issuer: "IBM",
    description: "Training in data visualization techniques using Python libraries",
  },
  {
    title: "Front-End Technologies",
    issuer: "IBM",
    description: "Proficiency in HTML, CSS, and JavaScript for building responsive web interfaces",
  }
]

export function Certifications() {
  return (
    <section id="certifications" className="py-20 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Certifications</h2>
            <p className="text-lg text-muted-foreground">Continuous learning and professional development</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <Card key={cert.title} className="p-6 space-y-4 hover:border-accent transition-colors">
                <Award className="h-8 w-8 text-accent" />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">{cert.title}</h3>
                  <p className="text-sm text-accent font-medium">{cert.issuer}</p>
                  <p className="text-sm text-muted-foreground">{cert.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
