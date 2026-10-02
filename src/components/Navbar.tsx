import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      const offset = window.innerHeight * 0.3
      let current = 'home'
      for (const name of navigation) {
        const section = document.getElementById(name.toLowerCase())
        if (section && section.getBoundingClientRect().top <= offset)
          current = name.toLowerCase()
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10
      )
        current = 'contact'
      setActive(current)
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const onClick = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="nav-shell">
      <div className="navbar" ref={menuRef}>
        <a
          href="#home"
          className="brand"
          aria-label="Shohruh — home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            s<span>.</span>
          </span>
          <span>
            SHOHRUH<span className="brand-dot">.</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              className={active === name.toLowerCase() ? 'active' : ''}
              aria-current={
                active === name.toLowerCase() ? 'location' : undefined
              }
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <SocialLinks />
          <a className="button button-small button-light" href="#contact">
            Let’s Talk
            <ArrowUpRight size={15} />
          </a>
        </div>
        <button
          className="menu-toggle icon-button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
          ref={menuButton}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        {open && (
          <div className="mobile-menu" id="mobile-navigation">
            <nav aria-label="Mobile navigation">
              {navigation.map((name) => (
                <a
                  key={name}
                  href={`#${name.toLowerCase()}`}
                  className={active === name.toLowerCase() ? 'active' : ''}
                  aria-current={
                    active === name.toLowerCase() ? 'location' : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {name}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </nav>
            <SocialLinks labels />
          </div>
        )}
      </div>
    </header>
  )
}
