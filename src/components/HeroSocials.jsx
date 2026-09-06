import { SOCIAL_LINKS } from '../lib/socials.jsx';

export default function HeroSocials({ className = '' } = {}) {
  return (
    <ul className={['site-hero__socs', className].filter(Boolean).join(' ')}>
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
            className="cursor-target"
            aria-label={label}
          >
            <Icon aria-hidden="true" />
            <span className="hidden lg:inline">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
