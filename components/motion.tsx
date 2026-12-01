"use client"

import { useEffect } from "react"

export function Motion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (preference.matches) continue
        const children = target.querySelectorAll(
          ".section-heading, .project-card, .skill-group, .record, .about-copy, .contact-links, form"
        )
        const elements = children.length ? Array.from(children) : [target]
        elements.forEach((element, index) => {
          const animation = element.animate([
            { opacity: 0.35, translate: "0 24px" },
            { opacity: 1, translate: "0 0" },
          ], { duration: 650, delay: Math.min(index * 85, 340), easing: "cubic-bezier(.2,.7,.2,1)" })
          animations.add(animation)
          animation.onfinish = () => animations.delete(animation)
        })
      }
    }, { rootMargin: "0px 0px -35px" })
    document.querySelectorAll("main section:not(#home)").forEach(element => observer.observe(element))
    const stopMotion = () => {
      if (preference.matches) {
        animations.forEach(animation => animation.cancel())
        animations.clear()
      }
    }
    preference.addEventListener("change", stopMotion)
    return () => {
      observer.disconnect()
      preference.removeEventListener("change", stopMotion)
      animations.forEach(animation => animation.cancel())
    }
  }, [])
  return <div className="reading-progress" aria-hidden="true"/>
}
