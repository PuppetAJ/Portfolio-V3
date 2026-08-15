import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const links = [
  {
    href: 'https://github.com/PuppetAJ',
    label: 'GitHub',
    Icon: FiGithub,
  },
  {
    href: 'https://www.linkedin.com/in/adrian-jimenez-1a1b3b1b3/',
    label: 'LinkedIn',
    Icon: FiLinkedin,
  },
  {
    href: 'mailto:adrianj.web@gmail.com',
    label: 'Email',
    Icon: FiMail,
  },
];

export default function SocialSidebar() {
  return (
    <aside
      className='sidebars social-sidebar fixed bottom-0 left-4 z-[300] hidden h-[min(22rem,45vh)] flex-col items-center gap-5 xl:left-8 xl:flex 2xl:left-14'
      aria-label='Social links'
    >
      <div className='flex flex-col items-center gap-5'>
        {links.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
            aria-label={label}
            className='text-[#949597] transition-colors hover:text-white'
          >
            <Icon className='h-7 w-7' aria-hidden='true' />
          </a>
        ))}
      </div>
      <div
        className='social-sidebar__line mt-1 w-0.5 flex-1 bg-[#503e79]'
        aria-hidden='true'
      />
    </aside>
  );
}
