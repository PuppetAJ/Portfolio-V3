'use client';

import DecryptedText from '@components/vendor/decrypted-text.jsx';

/**
 * Section h2 with React Bits decrypt-on-view.
 * @param {{ text: string, italic?: string, delay?: number }} props
 */
export default function SectionTitle({ text, italic = '', delay = 320 }) {
  return (
    <h2 className="section-title">
      <DecryptedText text={text} italic={italic} delay={delay} />
    </h2>
  );
}
