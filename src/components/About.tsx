import { profile } from '../data/profile'
import { Icon } from './Icon'

export default function About() {
  return (
    <section id="about" className="section section-anchor">
      <div className="container">
        <div className="about-layout reveal">
          <div>
            <span className="eyebrow">
              <span className="tiny-line" />A LITTLE ABOUT ME
            </span>
            <h2>
              Curious by nature.
              <br />
              <span className="muted-heading">Builder by choice.</span>
            </h2>
          </div>
          <div className="about-copy">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <span className="signature">
              Shohruh<span>↗</span>
            </span>
          </div>
        </div>
        <div className="about-details">
          {profile.details.map((detail, i) => (
            <div
              className="detail-card reveal"
              key={detail.label}
              style={{ transitionDelay: `${i * 65}ms` }}
            >
              <Icon name={detail.icon} size={21} />
              <span>{detail.label}</span>
              <strong>{detail.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
