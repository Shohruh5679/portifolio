import { useEffect } from 'react'

const cardSelector = '.project-card, .skill-card, .ai-card, .detail-card'
const buttonSelector = '.hero-actions .button, .nav-right > .button'

export default function useCinematicMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const root = document.documentElement
    const glow = document.querySelector<HTMLElement>('.cursor-glow')
    let scrollFrame = 0
    let pointerFrame = 0
    let lastEvent: PointerEvent | null = null
    let activeCard: HTMLElement | null = null
    let activeButton: HTMLElement | null = null
    const clearCard = () => {
      if (activeCard) {
        activeCard.style.removeProperty('--tilt-x')
        activeCard.style.removeProperty('--tilt-y')
        activeCard.classList.remove('pointer-active')
        activeCard = null
      }
    }
    const clearButton = () => {
      if (activeButton) {
        activeButton.style.removeProperty('translate')
        activeButton = null
      }
    }
    const updateScroll = () => {
      scrollFrame = 0
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty(
        '--scroll-progress',
        `${max > 0 ? window.scrollY / max : 0}`,
      )
      const hero = document.querySelector<HTMLElement>('.hero')
      if (hero)
        hero.style.setProperty(
          '--hero-scroll',
          reduced.matches
            ? '0'
            : `${Math.min(window.scrollY / hero.offsetHeight, 1)}`,
        )
    }
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll)
    }
    const updatePointer = () => {
      pointerFrame = 0
      const event = lastEvent
      if (!event || reduced.matches || !pointer.matches) return
      if (glow) {
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
        glow.classList.add('is-active')
      }
      const target = event.target instanceof Element ? event.target : null
      const card = target?.closest<HTMLElement>(cardSelector) ?? null
      if (card !== activeCard) clearCard()
      if (card) {
        activeCard = card
        const rect = card.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        card.style.setProperty('--spot-x', `${x}px`)
        card.style.setProperty('--spot-y', `${y}px`)
        card.style.setProperty('--tilt-x', `${(0.5 - y / rect.height) * 4}deg`)
        card.style.setProperty('--tilt-y', `${(x / rect.width - 0.5) * 4}deg`)
        card.classList.add('pointer-active')
      }
      const button = target?.closest<HTMLElement>(buttonSelector) ?? null
      if (button !== activeButton) clearButton()
      if (button) {
        activeButton = button
        const rect = button.getBoundingClientRect()
        button.style.translate = `${(event.clientX - rect.left - rect.width / 2) * 0.13}px ${(event.clientY - rect.top - rect.height / 2) * 0.18}px`
      }
    }
    const onPointer = (event: PointerEvent) => {
      lastEvent = event
      if (!pointerFrame && !reduced.matches && pointer.matches)
        pointerFrame = requestAnimationFrame(updatePointer)
    }
    const reset = () => {
      lastEvent = null
      cancelAnimationFrame(pointerFrame)
      pointerFrame = 0
      clearCard()
      clearButton()
      glow?.classList.remove('is-active')
      updateScroll()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    document.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    reduced.addEventListener('change', reset)
    pointer.addEventListener('change', reset)
    const sizeObserver = new ResizeObserver(onScroll)
    sizeObserver.observe(document.body)
    updateScroll()
    return () => {
      cancelAnimationFrame(scrollFrame)
      cancelAnimationFrame(pointerFrame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('pointermove', onPointer)
      document.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      reduced.removeEventListener('change', reset)
      pointer.removeEventListener('change', reset)
      sizeObserver.disconnect()
      reset()
      root.style.removeProperty('--scroll-progress')
    }
  }, [])
}
