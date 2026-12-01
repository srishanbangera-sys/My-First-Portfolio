import { Download, FileText } from "lucide-react"
import { resume } from "@/lib/portfolio"

export function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="resume-panel">
      <FileText className="document-icon" size={40} aria-hidden="true"/>
      <div><h2 id="resume-title">Resume<i>.</i></h2>
        <p>Projects, technical skills, education, and achievements in a one-page PDF.</p></div>
      <a className="button primary" href={resume} download="Srishan_Bangera_Resume.pdf"><Download size={17}/>Download Resume</a>
    </section>
  )
}
