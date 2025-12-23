import { Card } from "@/components/ui/card"
import { GraduationCap, MapPin, Briefcase } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About Me</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {
                "I’m a fourth-semester B.Tech Computer Science student with a growing interest in AI, web development, and data analytics. I enjoy turning ideas into practical projects and continuously exploring new technologies. I’m currently building my skills through hackathons, seminars, and hands-on projects that help me learn beyond the classroom. B.Tech Computer Science student at Srinivas University with a growing interest in AI, web development, and data analytics. I enjoy turning ideas into practical projects and continuously exploring new technologies."
              }
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-3 hover:border-accent transition-colors">
              <GraduationCap className="h-8 w-8 text-accent" />
              <h3 className="font-semibold text-lg">Education</h3>
              <div className="space-y-1">
                <p className="text-sm text-foreground">Bachelor of Technology</p>
                <p className="text-sm text-muted-foreground">Srinivas University</p>
                <p className="text-sm text-accent">CGPA: 8.5/10.0</p>
              </div>
            </Card>

            <Card className="p-6 space-y-3 hover:border-accent transition-colors">
              <Briefcase className="h-8 w-8 text-accent" />
              <h3 className="font-semibold text-lg">Role</h3>
              <div className="space-y-1">
                <p className="text-sm text-foreground">Media Assistant</p>
                <p className="text-sm text-muted-foreground">Nexus Club</p>
                <p className="text-sm text-muted-foreground">Srinivas University</p>
              </div>
            </Card>

            <Card className="p-6 space-y-3 hover:border-accent transition-colors">
              <MapPin className="h-8 w-8 text-accent" />
              <h3 className="font-semibold text-lg">Location</h3>
              <div className="space-y-1">
                <p className="text-sm text-foreground">Mangalore, Karnataka</p>
                <p className="text-sm text-muted-foreground">India</p>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Interests & Focus Areas</h3>
            <div className="flex flex-wrap gap-3">
              {[
                "Software Engineering",
                "AI & Machine Learning",
                "Computer Vision",
                "Web Development",
                "Data Analytics",
                "Robotics",
              ].map((interest) => (
                <span
                  key={interest}
                  className="px-4 py-2 bg-accent/10 text-accent-foreground rounded-lg text-sm font-medium"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
