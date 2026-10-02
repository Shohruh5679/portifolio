import { skills } from '../data/skills'
import { Icon } from './Icon'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="section section-anchor">
      <div className="container">
        <SectionHeading
          label="MY TOOLKIT"
          title="The tools behind the ideas."
          description="A growing collection of technologies I use to bring things to life."
        />
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <article
              className="skill-card reveal"
              key={skill.title}
              style={{ transitionDelay: `${i * 65}ms` }}
            >
              <div className="skill-header">
                <div className="skill-icon">
                  <Icon name={skill.icon} size={23} />
                </div>
                <span className="card-number">0{i + 1}</span>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.caption}</p>
              <div className="skill-tags">
                {skill.items.map((item, j) => (
                  <span
                    className={j === 0 ? 'tag featured-tag' : 'tag'}
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
