import { useEffect, useState } from 'react';

export const SECTIONS = [
  { id: 'landing', index: '01', label: 'Hero' },
  { id: 'about', index: '02', label: 'About' },
  { id: 'projects', index: '03', label: 'Work' },
  { id: 'contact', index: '04', label: 'Contact' },
];

/**
 * Scroll spy that treats the top of the page as Hero (01).
 * @returns {string}
 */
export function useActiveSection() {
  const [activeId, setActiveId] = useState('landing');

  useEffect(() => {
    const spy = () => {
      if (window.scrollY < 72) {
        setActiveId('landing');
        return;
      }

      const line = Math.round(window.innerHeight * 0.32);
      let current = 'landing';
      for (const section of SECTIONS) {
        const node = document.getElementById(section.id);
        if (!node) continue;
        if (node.getBoundingClientRect().top <= line) current = section.id;
      }
      setActiveId(current);
    };

    spy();
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    return () => {
      window.removeEventListener('scroll', spy);
      window.removeEventListener('resize', spy);
    };
  }, []);

  return activeId;
}
