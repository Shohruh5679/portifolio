import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import NeuralOrb from './NeuralOrb'

export default function Hero() {
  return (
    <section id="home" className="hero section-anchor">
      <div className="hero-grid-bg" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="status-dot" />
            AI/ML Developer from Uzbekistan
          </div>
          <h1>
            Building the
            <br />
            future with
            <br />
            <span className="gradient-text">
              AI &amp; Code<span className="heading-period">.</span>
            </span>
          </h1>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-light">
              View Projects
              <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="button button-outline">
              Let’s Talk
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="hero-technologies">
            {profile.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <NeuralOrb />
        </div>
        <div className="hero-bottom">
          <a href="#about" className="scroll-cue">
            <span className="scroll-icon">
              <ArrowDown size={14} />
            </span>
            SCROLL TO EXPLORE
          </a>
          <span className="hero-note">
            A little curiosity. A lot of possibilities.
            <ArrowDownRight size={17} />
          </span>
        </div>
      </div>
    </section>
  )
}
