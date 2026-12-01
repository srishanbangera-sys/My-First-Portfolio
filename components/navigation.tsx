"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"

const links = [
  ["Projects", "projects"], ["About", "about"], ["Skills", "skills"],
  ["Education", "education"], ["Resume", "resume"],
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"))
    const update = () => {
      setScrolled(window.scrollY > 24)
      const current = sections.filter(section => section.getBoundingClientRect().top <= 160).pop()
      setActive(current?.id ?? "")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus() }
    }
    document.addEventListener("keydown", close)
    return () => document.removeEventListener("keydown", close)
  }, [open])

  return (
    <header className={"masthead" + (scrolled ? " scrolled" : "")} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="shell header-inner">
        <a href="#home" className="brand" aria-label="Srishan Bangera, home" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">SB</span><span>Srishan Bangera</span>
        </a>
        <nav className={open ? "nav-links open" : "nav-links"} id="navigation" aria-label="Main navigation">
          {links.map(([label, id]) => <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-mobile-contact" href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-button" aria-label="Toggle light and dark theme" onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}>
            <Sun className="sun" size={18}/><Moon className="moon" size={18}/>
          </button>
          <a href="#contact" className="nav-contact" onClick={() => setOpen(false)}>Get in touch</a>
          <button ref={trigger} className="icon-button menu" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </div>
    </header>
  )
}
