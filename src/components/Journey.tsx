import { journey } from '../data/journey'
import { Icon } from './Icon'
import SectionHeading from './SectionHeading'

export default function Journey() {
  return (
    <section id="journey" className="section section-anchor">
      <div className="container journey-layout">
        <div className="journey-intro">
          <SectionHeading
            label="THE JOURNEY"
            title="Learning. Building. Becoming."
            description="Every project is a step forward. Here’s where I am — and where I’m heading."
          />
          <div className="journey-quote reveal">
            <span>“</span>
            <p>
              The best way to understand
              <br />
              the future is to build toward it.
            </p>
            <span className="quote-attribution">MY APPROACH, EVERY DAY.</span>
          </div>
        </div>
        <ol className="timeline">
          {journey.map((item, i) => (
            <li
              className={`timeline-item reveal ${item.year === 'Future' ? 'future-item' : ''}`}
              key={item.title}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="timeline-icon">
                <Icon name={item.type} size={18} />
              </div>
              <div className="timeline-content">
                <span className="timeline-year">
                  {item.year}
                  {item.year === 'Future' && <span>THE AMBITION</span>}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
