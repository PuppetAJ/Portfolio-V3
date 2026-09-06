'use client';

import { useEffect, useState } from 'react';
import { subscribeTheme } from '@lib/theme.js';
import Topography from '@components/vendor/topography.jsx';

const DARK = {
  lowColor: '#181a1e',
  midColor: '#868a95',
  highColor: '#e5e7eb',
  opacity: 0.12,
};

// Contours are premultiplied against the page, so light mode needs both a
// darker palette and more alpha to read against paper.
const LIGHT = {
  lowColor: '#c9ccd4',
  midColor: '#767b88',
  highColor: '#13151b',
  opacity: 0.2,
};

export default function HeroTopography() {
  const [light, setLight] = useState(false);

  useEffect(() => subscribeTheme(setLight), []);

  const palette = light ? LIGHT : DARK;

  return (
    <div className="site-hero__topo" aria-hidden="true">
      <Topography
        speed={0.15}
        morphAmount={2.4}
        morphSpeed={0.05}
        bands={2}
        thickness={0.01}
        scale={1.7}
        pixelSize={1}
        glow={0.5}
        contrast={3}
        brightness={1}
        grainIntensity={0.05}
        lowColor={palette.lowColor}
        midColor={palette.midColor}
        highColor={palette.highColor}
        colorMode="elevation"
        opacity={palette.opacity}
        grain
        mouseInteraction={false}
      />
    </div>
  );
}
