import { Button } from "@/components/ui/button"
import { Download, Mail } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">Srishan Bangera</h1>
            <p className="text-xl md:text-2xl text-muted-foreground">B.Tech Computer Science Student</p>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            Fourth-semester Computer Science student passionate about AI, web development, and data analytics. I
            transform innovative ideas into practical solutions through hackathons, research, and hands-on projects.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" asChild>
              <a href="#contact">
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/SRISHAN BANGERA RESUME.pdf" target="_blank">View Resume</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
