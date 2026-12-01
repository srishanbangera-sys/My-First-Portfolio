import { Download, Layers, MapPin } from "lucide-react"
import { asset, resume } from "@/lib/portfolio"

export function Hero() {
  return (
    <section id="home" aria-labelledby="name" className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="short-rule"/>Computer Science &amp; Engineering</p>
        <h1 id="name"><span>Srishan</span> <span>Bangera<i>.</i></span></h1>
        <p className="hero-description">I build full-stack applications and AI systems, from conversational property search to computer vision and robotics.</p>
        <div className="actions">
          <a className="button primary" href="#projects"><Layers size={17}/>Explore projects</a>
          <a className="button secondary" href={resume} download="Srishan_Bangera_Resume.pdf"><Download size={17}/>Download Resume</a>
        </div>
      </div>
      <figure className="portrait">
        <div className="portrait-mat">
          <img className="portrait-img" src={asset("images/srishan.webp")} alt="Srishan Bangera" width="720" height="880" fetchPriority="high"/>
          <span className="corner tl"/><span className="corner tr"/><span className="corner bl"/><span className="corner br"/>
        </div>
        <figcaption><span><MapPin size={14}/> Mangalore, India</span><span className="film-code" aria-hidden="true"/></figcaption>
      </figure>
    </section>
  )
}
