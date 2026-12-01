import { Linkedin, Mail, Phone } from "lucide-react"
import { email, linkedin } from "@/lib/portfolio"

export function Contact() {
  return (
    <section id="contact" className="section split-section contact" aria-labelledby="contact-title">
      <div><h2 id="contact-title">Get in touch<i>.</i></h2>
        <div className="contact-links">
          <a href={"mailto:" + email}><Mail/>{email}</a>
          <a href="tel:+918217056823"><Phone/>+91 82170 56823</a>
          <a href={linkedin}><Linkedin/>LinkedIn</a>
        </div>
      </div>
      <form action="https://formspree.io/f/xgowrgga" method="post">
        <div className="form-pair">
          <label>Name<input required name="name" autoComplete="name"/></label>
          <label>Email<input required type="email" name="email" autoComplete="email"/></label>
        </div>
        <label>Message<textarea name="message" required rows={4}/></label>
        <button className="button secondary" type="submit"><Mail size={16}/>Send message</button>
      </form>
    </section>
  )
}
