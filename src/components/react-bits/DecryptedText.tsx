import React, { useEffect, useState, useCallback } from 'react';

export interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  characters?: string;
  className?: string;
  animateOnHover?: boolean;
  triggerKey?: number;
}

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-=<>_';

export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  speed = 28,
  maxIterations = 12,
  characters = DEFAULT_CHARS,
  className = '',
  animateOnHover = true,
  triggerKey = 0,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const shouldSkipAnimation = () => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 768
    );
  };

  const runDecryption = useCallback(() => {
    if (isScrambling || shouldSkipAnimation()) {
      setDisplayText(text);
      return;
    }
    setIsScrambling(true);

    let iteration = 0;
    const totalLength = text.length;

    const interval = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '·' || char === '—' || char === '|') return char;
            const revealProgress = (iteration / maxIterations) * totalLength;
            if (idx < revealProgress) {
              return text[idx];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );

      iteration += 1;
      if (iteration > maxIterations) {
        window.clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [text, speed, maxIterations, characters, isScrambling]);

  useEffect(() => {
    const cleanup = runDecryption();
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, triggerKey]);

  return (
    <span
      onMouseEnter={animateOnHover ? runDecryption : undefined}
      className={`inline-block font-mono tabular-nums cursor-default select-none ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
};
