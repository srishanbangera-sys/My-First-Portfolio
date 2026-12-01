"use client"

import { useEffect } from "react"

export function Motion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const animations = new Map<Element, Animation>()
    const elements = Array.from(document.querySelectorAll<HTMLElement>(
      "main .section-heading, .split-section > h2, .about-copy > *, .project-card, .skill-group, .record, .resume-panel > *, .contact h2, .contact-links, .contact form"
    ))
    const reveal = (element: Element) => {
      element.removeAttribute("data-scroll-pending")
      animations.get(element)?.cancel()
      animations.delete(element)
    }
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (preference.matches || !target.hasAttribute("data-scroll-pending")) {
          reveal(target)
          continue
        }
        const index = Array.from(target.parentElement?.children ?? []).indexOf(target)
        const animation = target.animate([
          { opacity: 0, translate: "0 36px" },
          { opacity: 1, translate: "0 0" },
        ], {
          duration: 800, delay: Math.max(0, index % 3) * 90,
          easing: "cubic-bezier(.16,1,.3,1)", fill: "both",
        })
        animations.set(target, animation)
        animation.onfinish = () => reveal(target)
      }
    }, { rootMargin: "0px 0px -45px", threshold: 0.08 })

    const configure = () => {
      observer.disconnect()
      elements.forEach(element => {
        reveal(element)
        // Only prepare content below the fold, keeping the initial paint immediate.
        if (!preference.matches && element.getBoundingClientRect().top >= window.innerHeight - 45) {
          element.setAttribute("data-scroll-pending", "")
          observer.observe(element)
        }
      })
    }
    // Keyboard navigation should reveal a focused element immediately.
    const onFocus = (event: FocusEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      elements.filter(element => element.contains(target)).forEach(element => {
        observer.unobserve(element)
        reveal(element)
      })
    }
    configure()
    preference.addEventListener("change", configure)
    document.addEventListener("focusin", onFocus)
    return () => {
      observer.disconnect()
      preference.removeEventListener("change", configure)
      document.removeEventListener("focusin", onFocus)
      elements.forEach(reveal)
    }
  }, [])
  return <div className="reading-progress" aria-hidden="true"/>
}
