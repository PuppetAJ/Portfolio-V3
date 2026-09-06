'use client';

import { useId, useState } from 'react';
import ProjectDiagram from '@components/sections/Projects/Diagram.jsx';

/**
 * Preview / figure switcher. Preview is the default so the still leads.
 * @param {{
 *   diagram: string,
 *   title?: string,
 *   cover?: string | null,
 *   coverAlt?: string,
 *   mark?: string,
 *   kicker?: string,
 * }} props
 */
export default function ProjectFigure({
  diagram,
  title = '',
  cover = null,
  coverAlt = '',
  mark = '',
  kicker = '',
}) {
  const [tab, setTab] = useState('preview');
  const uid = useId();
  const previewId = `${uid}-preview`;
  const figureId = `${uid}-figure`;

  return (
    <div className="work-case__figure">
      <div
        className="work-case__tabs"
        role="tablist"
        aria-label="Project media"
      >
        <button
          type="button"
          role="tab"
          id={`${uid}-tab-preview`}
          className="work-case__tab cursor-target"
          aria-selected={tab === 'preview'}
          aria-controls={previewId}
          onClick={() => setTab('preview')}
        >
          <span>01</span> Preview
        </button>
        <button
          type="button"
          role="tab"
          id={`${uid}-tab-figure`}
          className="work-case__tab cursor-target"
          aria-selected={tab === 'figure'}
          aria-controls={figureId}
          onClick={() => setTab('figure')}
        >
          <span>02</span> Figure
        </button>
      </div>

      <div className="work-case__stage">
        <div
          id={previewId}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-preview`}
          className="work-case__preview"
          hidden={tab !== 'preview'}
        >
          {cover ? (
            <>
              <img src={cover} alt={coverAlt} />
              <div className="work-case__preview-veil">
                <span className="work-case__preview-kicker">{kicker}</span>
                <span className="work-case__preview-title">{title}</span>
              </div>
            </>
          ) : (
            <div className="work-card__mark" aria-hidden="true">
              <span className="work-card__mark-kicker">{kicker}</span>
              <span className="work-card__mark-title">{mark || title}</span>
            </div>
          )}
        </div>

        <div
          id={figureId}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-figure`}
          hidden={tab !== 'figure'}
        >
          {tab === 'figure' ? <ProjectDiagram diagram={diagram} /> : null}
        </div>
      </div>
    </div>
  );
}
