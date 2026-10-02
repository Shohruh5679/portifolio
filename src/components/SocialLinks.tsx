import { profile } from '../data/profile'
import { Icon } from './Icon'

export default function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className={labels ? 'social-links social-labels' : 'social-links'}>
      {profile.socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${social.name} (opens in a new tab)`}
          className={labels ? 'social-button' : 'icon-button'}
        >
          <Icon name={social.icon} size={18} />
          {labels && (
            <>
              <span>{social.name}</span>
              <Icon name="arrow" size={14} />
            </>
          )}
        </a>
      ))}
    </div>
  )
}
