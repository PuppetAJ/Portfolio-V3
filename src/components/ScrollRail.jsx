'use client';

import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { SECTIONS, useActiveSection } from '../lib/useActiveSection.js';

/**
 * Side rail with a track, traveling tick, and expanding names.
 */
export default function ScrollRail() {
  const activeId = useActiveSection();
  const activeIndex = Math.max(
    0,
    SECTIONS.findIndex((section) => section.id === activeId)
  );
  const prev = SECTIONS[Math.max(activeIndex - 1, 0)];
  const next = SECTIONS[Math.min(activeIndex + 1, SECTIONS.length - 1)];
  const tickTop =
    SECTIONS.length > 1 ? (activeIndex / (SECTIONS.length - 1)) * 100 : 0;

  return (
    <aside
      className="scroll-rail hidden min-[1200px]:flex"
      aria-label="Section index"
    >
      <ol className="scroll-rail__list">
        {SECTIONS.map((section) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={
                  active
                    ? 'scroll-rail__dot is-active cursor-target'
                    : 'scroll-rail__dot cursor-target'
                }
                aria-label={`${section.index} ${section.label}`}
                aria-current={active ? 'true' : undefined}
              >
                <span className="scroll-rail__index">{section.index}</span>
                <span className="scroll-rail__name hidden xl:inline">
                  {section.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <div className="scroll-rail__axis">
        <a
          className="scroll-rail__chevron cursor-target"
          href={`#${prev.id}`}
          aria-label={`Scroll to ${prev.label}`}
        >
          <FiChevronUp aria-hidden="true" />
        </a>
        <span className="scroll-rail__track" aria-hidden="true">
          <span className="scroll-rail__tick" style={{ top: `${tickTop}%` }} />
        </span>
        <a
          className="scroll-rail__chevron cursor-target"
          href={`#${next.id}`}
          aria-label={`Scroll to ${next.label}`}
        >
          <FiChevronDown aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
