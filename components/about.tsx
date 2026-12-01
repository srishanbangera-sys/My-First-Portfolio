import { GitBranch, ScanFace, Workflow } from "lucide-react"

export function About() {
  return (
    <section id="about" className="section split-section" aria-labelledby="about-title">
      <h2 id="about-title">About me<i>.</i></h2>
      <div className="about-copy">
        <p className="lead">I’m a Computer Science Engineering student at Srinivas University in Mangalore.</p>
        <p>My work brings together web development and machine learning. I build retrieval-augmented generation (RAG) pipelines, use language models to guide conversations, and work with computer vision to recognize faces and track attendance.</p>
        <ul className="focus-list"><li><GitBranch/>Full-stack development</li><li><Workflow/>Generative AI</li><li><ScanFace/>Computer vision</li></ul>
      </div>
    </section>
  )
}
