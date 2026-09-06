'use client';

import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';

const tz = 'America/New_York';

function periodLabel(value) {
  const compact = String(value ?? '')
    .replace(/[.\s]/g, '')
    .toLowerCase();
  return compact.startsWith('p') ? 'PM' : 'AM';
}

function readParts() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).formatToParts(new Date());

  const get = (type) => parts.find((part) => part.type === type)?.value ?? '';
  const period = periodLabel(get('dayPeriod'));
  const hour = get('hour') || '–';
  const minute = get('minute') || '––';
  const second = get('second') || '––';
  const zone = get('timeZoneName') || 'ET';

  return {
    full: `${hour}:${minute}:${second} ${period} ${zone}`,
    short: `${hour}:${minute} ${period}`,
  };
}

/**
 * Live Eastern-time readout for Atlanta.
 * @param {{ className?: string }} [props]
 */
export default function HeroClock({ className = '' } = {}) {
  const [stamp, setStamp] = useState(readParts);

  useEffect(() => {
    const tick = () => setStamp(readParts());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time className={cn('site-clock', className)} dateTime={stamp.full}>
      <span className='site-clock__full hidden xl:inline'>{stamp.full}</span>
      <span className='site-clock__short inline xl:hidden'>
        {stamp.short}
      </span>
    </time>
  );
}
