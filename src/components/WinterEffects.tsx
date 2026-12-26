import { useEffect, useRef, useState } from 'react'
import { Snowflake } from 'lucide-react'
import type { Language } from '../i18n'

const copy = {
  en: {
    on: 'Snow on',
    off: 'Snow off',
    stop: 'Turn snow off',
    start: 'Turn snow on',
    reduced: 'Motion reduced',
  },
  uz: {
    on: 'Qor yoqilgan',
    off: 'Qor o‘chiq',
    stop: 'Qorni o‘chirish',
    start: 'Qorni yoqish',
    reduced: 'Harakat kamaytirilgan',
  },
  ru: {
    on: 'Снег включён',
    off: 'Снег выключен',
    stop: 'Выключить снег',
    start: 'Включить снег',
    reduced: 'Движение уменьшено',
  },
}

type Flake = {
  x: number
  y: number
  radius: number
  speed: number
  phase: number
  opacity: number
}

function savedPreference() {
  if (typeof window === 'undefined') return true
  try {
    return window.localStorage.getItem('portfolio-snow') !== 'off'
  } catch {
    return true
  }
}

export default function WinterEffects({ language }: { language: Language }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [enabled, setEnabled] = useState(savedPreference)
  const [reduced, setReduced] = useState(true)
  const labels = copy[language]
  const active = enabled && !reduced

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(preference.matches)
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return
    const context = canvas.getContext('2d', { alpha: true })
    if (!context) return

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let frame = 0
    let previous = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const lowPower = (navigator.hardwareConcurrency || 8) <= 4
      const count = width < 700 || lowPower ? 22 : 48
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.7 + Math.random() * 1.5,
        speed: 13 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.2 + Math.random() * 0.32,
      }))
    }

    const draw = (time: number) => {
      if (document.hidden) return
      if (!previous) previous = time
      const elapsed = time - previous
      if (elapsed >= 1000 / 24) {
        const delta = Math.min(elapsed / 1000, 0.08)
        previous = time
        context.clearRect(0, 0, width, height)
        for (const flake of flakes) {
          flake.y += flake.speed * delta
          flake.x += Math.sin(time / 2400 + flake.phase) * 5 * delta
          if (flake.y > height + 5) {
            flake.y = -5
            flake.x = Math.random() * width
          }
          context.beginPath()
          context.fillStyle = `rgba(220, 243, 255, ${flake.opacity})`
          context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
          context.fill()
        }
      }
      frame = window.requestAnimationFrame(draw)
    }

    const visibility = () => {
      window.cancelAnimationFrame(frame)
      previous = 0
      if (!document.hidden) frame = window.requestAnimationFrame(draw)
    }

    resize()
    if (!document.hidden) frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', visibility)
      context.clearRect(0, 0, width, height)
    }
  }, [active])

  const toggle = () => {
    const next = !enabled
    setEnabled(next)
    try {
      window.localStorage.setItem('portfolio-snow', next ? 'on' : 'off')
    } catch {
      /* Keep a session-only preference. */
    }
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        className="winter-snow"
        aria-hidden="true"
        hidden={!active}
      />
      <button
        className="winter-toggle"
        type="button"
        onClick={toggle}
        aria-label={
          reduced ? labels.reduced : active ? labels.stop : labels.start
        }
        aria-pressed={active}
        disabled={reduced}
      >
        <Snowflake size={15} aria-hidden="true" />
        <span>
          {reduced ? labels.reduced : active ? labels.on : labels.off}
        </span>
      </button>
    </>
  )
}
