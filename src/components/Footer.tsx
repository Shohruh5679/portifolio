import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="footer-main">
          <a href="#home" className="brand">
            SHOHRUH<span className="brand-dot">.</span>
          </a>
          <p>Built with curiosity, code and AI.</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {profile.name}</span>
          <div className="footer-links">
            {profile.socials.map((social) => (
              <a
                href={social.href}
                key={social.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name}
              </a>
            ))}
          </div>
          <a href="#home" className="back-top">
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
