'use client';

import { useState } from 'react';
import {
  HoveredLink,
  Menu,
  MenuItem,
  ProductItem,
} from '../ui/navbar-menu';
import { cn } from '../../lib/utils';

const projects = [
  {
    title: 'Run Buddy',
    href: '#',
    src: '/resources/images/runbuddy.webp',
    description: 'Early HTML/CSS site from the UNCC bootcamp.',
  },
  {
    title: 'RoadE',
    href: '#',
    src: '/resources/images/roade.webp',
    description: 'Event finder with filters and search history.',
  },
  {
    title: 'Tech Blog',
    href: '#',
    src: '/resources/images/blog.webp',
    description: 'Auth, posts, and comments on a demo blog.',
  },
  {
    title: 'JATE',
    href: '#',
    src: '/resources/images/jate.webp',
    description: 'Offline-capable text editor PWA.',
  },
  {
    title: 'GrimRepo',
    href: '#',
    src: '/resources/images/grimrepo.webp',
    description: '3D card game inspired by Inscryption.',
  },
  {
    title: "Chunk'd",
    href: '#',
    src: '/resources/images/chunkd.webp',
    description: 'Minecraft-style chunk explorer and build forum.',
  },
];

/**
 * Aceternity Navbar Menu, styled to match the Portfolio-2024 nav aesthetics.
 * https://ui.aceternity.com/components/navbar-menu
 */
export default function Navbar({ className }) {
  const [active, setActive] = useState(null);

  return (
    <div
      className={cn(
        'pointer-events-none fixed top-3 left-1/2 z-[300] w-[min(40rem,92vw)] max-w-[40rem] -translate-x-1/2 px-2',
        className
      )}
    >
      <Menu setActive={setActive}>
        <a
          href='#landing'
          className='cursor-pointer pr-4 font-mulish text-base text-white hover:opacity-90'
        >
          Home
        </a>

        <MenuItem setActive={setActive} active={active} item='Navigation'>
          <div className='flex min-w-[8rem] flex-col space-y-4 text-base'>
            <HoveredLink href='#about'>About Me</HoveredLink>
            <HoveredLink href='#skills'>Skills</HoveredLink>
            <HoveredLink href='#projects'>My Projects</HoveredLink>
            <HoveredLink href='#contact'>Contact Me</HoveredLink>
          </div>
        </MenuItem>

        <MenuItem setActive={setActive} active={active} item='Projects'>
          <div className='grid grid-cols-1 gap-6 p-2 text-sm sm:grid-cols-2'>
            {projects.map((project) => (
              <ProductItem key={project.title} {...project} />
            ))}
          </div>
        </MenuItem>

        <MenuItem setActive={setActive} active={active} item='Social'>
          <div className='flex min-w-[8rem] flex-col space-y-4 text-base'>
            <HoveredLink
              href='https://github.com/PuppetAJ'
              target='_blank'
              rel='noreferrer'
            >
              GitHub
            </HoveredLink>
            <HoveredLink
              href='https://www.linkedin.com/in/adrian-jimenez-1a1b3b1b3/'
              target='_blank'
              rel='noreferrer'
            >
              LinkedIn
            </HoveredLink>
            <HoveredLink href='mailto:adrianj.web@gmail.com'>Email</HoveredLink>
          </div>
        </MenuItem>
      </Menu>
    </div>
  );
}
