import { ArrowUpRight, Github as GithubIcon, GitBranch } from 'lucide-react'
import { profile } from '../data/profile'

export default function GitHub() {
  return (
    <section className="github-section" aria-label="GitHub profile">
      <div className="container">
        <div className="github-card reveal">
          <div className="github-avatar">
            <GithubIcon size={35} strokeWidth={1.4} />
          </div>
          <div className="github-copy">
            <span className="eyebrow">THE CODE LIVES HERE</span>
            <h2>More curiosity. More commits.</h2>
            <p>
              <GitBranch size={14} />
              github.com / <span>{profile.githubUsername}</span>
            </p>
          </div>
          <a
            className="button button-outline"
            href={profile.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub
            <ArrowUpRight size={17} />
          </a>
          <div className="github-decoration" aria-hidden="true">
            {'{ }'}
          </div>
        </div>
      </div>
    </section>
  )
}
