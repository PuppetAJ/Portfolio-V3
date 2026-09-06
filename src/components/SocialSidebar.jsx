import { SOCIAL_LINKS } from '../lib/socials.jsx';

export default function SocialSidebar() {
  return (
    <aside
      className="sidebars social-sidebar hidden min-[1280px]:flex"
      aria-label="Social links"
    >
      <ul className="social-sidebar__list">
        {SOCIAL_LINKS.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
              aria-label={label}
              className="social-sidebar__btn cursor-target"
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <span className="social-sidebar__track" aria-hidden="true" />
    </aside>
  );
}
