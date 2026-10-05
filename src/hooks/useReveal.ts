import { useEffect } from 'react'

export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 },
    )
    const register = () =>
      document
        .querySelectorAll('.reveal:not(.is-visible)')
        .forEach((element) => {
          // Keep freshly inserted content above the fold visible immediately.
          if (element.getBoundingClientRect().top < window.innerHeight)
            element.classList.add('is-visible')
          else {
            const siblings = element.parentElement?.querySelectorAll('.reveal')
            const index = siblings ? Array.from(siblings).indexOf(element) : 0
            ;(element as HTMLElement).style.setProperty(
              '--reveal-delay',
              `${(index % 3) * 90}ms`,
            )
            element.classList.add('will-reveal')
            observer.observe(element)
          }
        })
    register()
    const mutations = new MutationObserver(register)
    mutations.observe(document.getElementById('root')!, {
      childList: true,
      subtree: true,
    })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])
}
