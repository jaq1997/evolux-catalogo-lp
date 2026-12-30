'use client'

import { useEffect } from 'react'

export function ScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08 })
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('reveal-ready')
        observer.observe(element)
      }
    })
    const stop = () => { elements.forEach(element => element.classList.remove('reveal-ready')); observer.disconnect() }
    motion.addEventListener('change', stop)
    return () => { stop(); motion.removeEventListener('change', stop) }
  }, [])
  return null
}
