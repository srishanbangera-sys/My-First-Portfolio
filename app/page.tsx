import { About } from "@/components/about"
import { Background } from "@/components/background"
import { Contact } from "@/components/contact"
import { Hero } from "@/components/hero"
import { Motion } from "@/components/motion"
import { Navigation } from "@/components/navigation"
import { Projects } from "@/components/projects"
import { Resume } from "@/components/resume"
import { Skills } from "@/components/skills"

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation/>
    <main id="main" className="shell">
      <Hero/><Projects/><About/><Skills/><Background/><Resume/><Contact/>
    </main>
    <footer className="shell"><span>© {new Date().getFullYear()} Srishan Bangera</span><a href="#home">Back to top</a></footer>
    <Motion/>
  </>
}
