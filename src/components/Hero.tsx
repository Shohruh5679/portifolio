import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { profile } from '../data/profile'
import NeuralOrb from './NeuralOrb'

const CinematicScene = lazy(() => import('./CinematicScene'))

export default function Hero() {
  return (
    <section id="home" className="hero section-anchor">
      <div className="hero-grid-bg" />
      <div className="hero-ambient hero-ambient-cyan" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-violet" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="status-dot" />
            AI / ML &amp; FULL-STACK DEVELOPER
          </div>
          <h1 aria-label="Engineering intelligence.">
            <span className="hero-word" aria-hidden="true">
              Engineering
            </span>
            <span className="hero-word hero-word-second" aria-hidden="true">
              intelligence<span className="heading-period">.</span>
            </span>
          </h1>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-light">
              Explore work
              <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="button button-outline">
              Let's talk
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
          <Suspense
            fallback={
              <div className="scene-loading">
                <NeuralOrb />
              </div>
            }
          >
            <CinematicScene />
          </Suspense>
        </div>
        <div className="hero-bottom">
          <a href="#projects" className="scroll-cue">
            <span className="scroll-icon">
              <ArrowDown size={14} />
            </span>
            SCROLL TO SELECTED WORK
          </a>
          <span className="hero-note">
            <MapPin size={13} /> {profile.location}
          </span>
        </div>
      </div>
    </section>
  )
}
