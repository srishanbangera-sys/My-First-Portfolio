"use client"

import { useEffect } from "react"

export function Motion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.classList.add("in-view")
        observer.unobserve(target)
      }
    }, { rootMargin: "0px 0px -24px" })
    document.querySelectorAll("main section:not(#home), .skill-group").forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  return null
}
