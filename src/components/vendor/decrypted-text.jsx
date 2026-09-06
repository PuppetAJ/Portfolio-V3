'use client';

// Ported from React Bits Decrypted Text:
// https://reactbits.dev/text-animations/decrypted-text

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const CHARSET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/**
 * Hacker-style decrypt: glyphs scramble, then resolve left to right.
 * @param {{
 *   text: string,
 *   speed?: number,
 *   sequential?: boolean,
 *   revealDirection?: 'start' | 'end' | 'center',
 *   characters?: string,
 *   className?: string,
 *   parentClassName?: string,
 *   encryptedClassName?: string,
 *   animateOn?: 'view' | 'hover',
 *   delay?: number,
 *   italic?: string,
 *   waitForPageReady?: boolean,
 * }} props
 */
export default function DecryptedText({
  text,
  speed = 36,
  sequential = true,
  revealDirection = 'start',
  characters = CHARSET,
  className = 'decrypted-text__char',
  parentClassName = '',
  encryptedClassName = 'decrypted-text__char is-encrypted',
  animateOn = 'view',
  delay = 0,
  italic = '',
  waitForPageReady = false,
} = {}) {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const [revealedIndices, setRevealedIndices] = useState(() => new Set());
  const [isDecrypted, setIsDecrypted] = useState(false);
  const hasAnimatedRef = useRef(false);

  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const delayRef = useRef(0);

  const availableChars = useMemo(() => characters.split(''), [characters]);

  const italicRange = useMemo(() => {
    if (!italic) return null;
    const start = text.indexOf(italic);
    if (start < 0) return null;
    return { start, end: start + italic.length };
  }, [text, italic]);

  const shuffleText = useCallback(
    (originalText, currentRevealed) =>
      originalText
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' ';
          if (currentRevealed.has(i)) return originalText[i];
          return availableChars[
            Math.floor(Math.random() * availableChars.length)
          ];
        })
        .join(''),
    [availableChars]
  );

  const triggerDecrypt = useCallback(() => {
    const empty = new Set();
    setRevealedIndices(empty);
    setDisplayText(shuffleText(text, empty));
    setIsDecrypted(false);
    setIsAnimating(true);
  }, [text, shuffleText]);

  useEffect(() => {
    if (!isAnimating) return;

    const getNextIndex = (revealedSet) => {
      const textLength = text.length;
      if (revealDirection === 'end') return textLength - 1 - revealedSet.size;
      if (revealDirection === 'center') {
        const middle = Math.floor(textLength / 2);
        const offset = Math.floor(revealedSet.size / 2);
        const nextIndex =
          revealedSet.size % 2 === 0 ? middle + offset : middle - offset - 1;
        if (
          nextIndex >= 0 &&
          nextIndex < textLength &&
          !revealedSet.has(nextIndex)
        ) {
          return nextIndex;
        }
        for (let i = 0; i < textLength; i += 1) {
          if (!revealedSet.has(i)) return i;
        }
        return 0;
      }
      return revealedSet.size;
    };

    intervalRef.current = setInterval(() => {
      setRevealedIndices((prevRevealed) => {
        if (!sequential) {
          setDisplayText(shuffleText(text, prevRevealed));
          return prevRevealed;
        }
        if (prevRevealed.size < text.length) {
          const nextIndex = getNextIndex(prevRevealed);
          const next = new Set(prevRevealed);
          next.add(nextIndex);
          setDisplayText(shuffleText(text, next));
          return next;
        }
        clearInterval(intervalRef.current);
        setIsAnimating(false);
        setIsDecrypted(true);
        setDisplayText(text);
        return prevRevealed;
      });
    }, speed);

    return () => clearInterval(intervalRef.current);
  }, [isAnimating, text, speed, sequential, revealDirection, shuffleText]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hasAnimatedRef.current = true;
      setDisplayText(text);
      setIsDecrypted(true);
    }
  }, [text]);

  useEffect(() => () => window.clearTimeout(delayRef.current), []);

  useEffect(() => {
    if (animateOn !== 'view' || hasAnimatedRef.current) return undefined;

    let cancelled = false;
    let observer;

    const watch = () => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting || hasAnimatedRef.current) return;
            hasAnimatedRef.current = true;
            delayRef.current = window.setTimeout(triggerDecrypt, delay);
            observer?.disconnect();
          });
        },
        { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
      );
      if (containerRef.current) observer.observe(containerRef.current);
    };

    const start = () => {
      if (cancelled) return;
      watch();
    };

    if (
      waitForPageReady &&
      !document.documentElement.classList.contains('page-ready')
    ) {
      const mo = new MutationObserver(() => {
        if (document.documentElement.classList.contains('page-ready')) {
          mo.disconnect();
          start();
        }
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      });
      return () => {
        cancelled = true;
        mo.disconnect();
        observer?.disconnect();
      };
    }

    start();
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [animateOn, triggerDecrypt, delay, waitForPageReady]);

  const isActive = isAnimating || isDecrypted;

  return (
    <span
      ref={containerRef}
      className={`decrypted-text ${parentClassName} ${isActive ? 'is-active' : ''}`.trim()}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {displayText.split('').map((char, index) => {
          const revealed =
            revealedIndices.has(index) || (!isAnimating && isDecrypted);
          const isItalic =
            italicRange &&
            index >= italicRange.start &&
            index < italicRange.end;
          return (
            <span
              key={`${char}-${index}`}
              className={[
                revealed ? className : encryptedClassName,
                isItalic ? 'is-italic' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
