import { Award, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section
      className="section achievements-section"
      aria-labelledby="achievements-title"
    >
      <div className="container">
        <SectionHeading
          label="MILESTONES THAT MATTER"
          title="Small wins. Lasting progress."
        />
        <h2 id="achievements-title" className="sr-only">
          Achievements
        </h2>
        <div className="achievements-grid">
          {profile.achievements.map((achievement, i) => (
            <div className="achievement reveal" key={achievement}>
              <span className="achievement-icon">
                <Award size={19} strokeWidth={1.6} />
              </span>
              <span>{achievement}</span>
              <span className="achievement-number">0{i + 1}</span>
            </div>
          ))}
        </div>
        <p className="achievement-note">
          Always a work in progress.
          <ArrowUpRight size={14} />
        </p>
      </div>
    </section>
  )
}
