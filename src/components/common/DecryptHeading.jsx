'use client';

import DecryptedText from '@components/vendor/decrypted-text.jsx';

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
