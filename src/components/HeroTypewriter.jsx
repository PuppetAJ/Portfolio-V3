'use client';

import { useEffect, useState } from 'react';

const ROLES = [
  'Full-Stack Developer.',
  'Software Engineer.',
  'Graphic Designer.',
  'DevOps Engineer.',
];

const LONGEST_ROLE = ROLES.reduce((a, b) => (a.length >= b.length ? a : b));

const TYPE_MS = 58;
const DELETE_MS = 34;
const HOLD_MS = 1500;
const GAP_MS = 280;

/**
 * Cycling role typewriter — lavender text, block caret.
 * A hidden copy of the longest role reserves width/height so shorter
 * phrases (and wrapping on small screens) don't shove the layout around.
 */
export default function HeroTypewriter() {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduced) {
      setText(ROLES[0]);
      return;
    }

    const current = ROLES[roleIndex];
    const done = !deleting && text === current;
    const empty = deleting && text === '';
    const delay = done
      ? HOLD_MS
      : empty
        ? GAP_MS
        : deleting
          ? DELETE_MS
          : TYPE_MS;

    const id = window.setTimeout(() => {
      if (done) {
        setDeleting(true);
        return;
      }
      if (empty) {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
        return;
      }
      const nextLen = text.length + (deleting ? -1 : 1);
      setText(current.slice(0, nextLen));
    }, delay);

    return () => window.clearTimeout(id);
  }, [text, deleting, roleIndex]);

  return (
    <p className="site-hero__role" aria-live="polite">
      <span className="site-hero__role-slot">
        <span className="site-hero__role-sizer" aria-hidden="true">
          I'm a {LONGEST_ROLE}
        </span>
        <span className="site-hero__role-live">
          <span className="site-hero__role-prefix">I'm a </span>
          <span className="site-hero__role-typed">{text}</span>
          <span className="site-hero__role-caret" aria-hidden="true" />
        </span>
      </span>
    </p>
  );
}
