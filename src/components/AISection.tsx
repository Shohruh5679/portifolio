import { profile } from '../data/profile'
import { Icon } from './Icon'
import NeuralOrb from './NeuralOrb'

export default function AISection() {
  return (
    <section className="ai-section section" aria-labelledby="ai-title">
      <div className="ai-grid-bg" />
      <div className="container">
        <div className="ai-intro reveal">
          <div>
            <span className="eyebrow">
              <span className="tiny-line" />
              THE NEXT FRONTIER
            </span>
            <h2 id="ai-title">
              Exploring
              <br />
              <span className="gradient-text">Intelligence.</span>
            </h2>
            <p>
              From classical machine learning algorithms to practical AI
              products, I’m continuously experimenting with ways technology can
              solve real-world problems.
            </p>
            <span className="ai-footnote">
              <span className="status-dot" />
              CURIOSITY IS THE STARTING POINT.
            </span>
          </div>
          <NeuralOrb compact />
        </div>
        <div className="ai-cards">
          {profile.aiAreas.map((area, i) => (
            <article
              className="ai-card reveal"
              key={area.title}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <Icon name={area.icon} size={23} />
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
