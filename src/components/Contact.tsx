import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { profile } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Contact() {
  const [toast, setToast] = useState(false)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    },
    [],
  )

  return (
    <section id="contact" className="section contact-section section-anchor">
      <div className="container contact-layout">
        <div className="contact-copy reveal">
          <span className="eyebrow">
            <span className="tiny-line" />
            LET’S CONNECT
          </span>
          <h2>
            Have an idea?
            <br />
            <span className="gradient-text">Let’s build it.</span>
          </h2>
          <p>{profile.contactDescription}</p>
          <SocialLinks labels />
          <div className="contact-location">
            <span className="status-dot" />
            BASED IN UZBEKISTAN. THINKING BEYOND BORDERS.
          </div>
        </div>
        <form
          className="contact-form reveal"
          onSubmit={(event) => {
            event.preventDefault()
            setToast(true)
            if (toastTimer.current) clearTimeout(toastTimer.current)
            toastTimer.current = setTimeout(() => setToast(false), 7000)
          }}
        >
          <div className="form-topline">
            <span>START A CONVERSATION</span>
            <ArrowUpRight size={17} />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                placeholder="What should I call you?"
                required
                maxLength={100}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                maxLength={200}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Your idea</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a little about what you have in mind..."
              rows={4}
              required
              maxLength={3000}
            />
          </div>
          <button type="submit" className="button button-light form-submit">
            Send Message
            <ArrowUpRight size={18} />
          </button>
          <p className="form-note">
            Demo form · Use the social links to get in touch.
          </p>
        </form>
      </div>
      <div
        className={`toast ${toast ? 'toast-visible' : ''}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast && (
          <>
            <CheckCircle2 size={21} />
            <span>Thanks! This demo form is currently frontend-only.</span>
            <button
              className="icon-button"
              aria-label="Dismiss notification"
              onClick={() => setToast(false)}
            >
              <X size={17} />
            </button>
          </>
        )}
      </div>
    </section>
  )
}
