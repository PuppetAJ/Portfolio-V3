'use client';

import DecryptedText from '@components/vendor/decrypted-text.jsx';

/**
 * Decrypting heading used inside existing h1/h3 shells.
 * @param {{
 *   text: string,
 *   delay?: number,
 *   waitForPageReady?: boolean,
 *   parentClassName?: string,
 * }} props
 */
export default function DecryptHeading({
  text,
  delay = 180,
  waitForPageReady = false,
  parentClassName = '',
} = {}) {
  return (
    <DecryptedText
      text={text}
      delay={delay}
      waitForPageReady={waitForPageReady}
      parentClassName={parentClassName}
    />
  );
}
