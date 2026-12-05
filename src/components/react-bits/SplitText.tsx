import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: 'words' | 'chars';
  replayKey?: number;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.035,
  mode = 'words',
  replayKey = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');

  if (mode === 'chars' && !isMobile) {
    let charIndex = 0;
    return (
      <span key={replayKey} className={`inline-block ${className}`}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {words.map((word, wIdx) => (
            <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
              {word.split('').map((char, cIdx) => {
                const currentIndex = charIndex++;
                return (
                  <motion.span
                    key={cIdx}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: delay + currentIndex * (stagger * 0.55),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </span>
      </span>
    );
  }

  return (
    <span key={replayKey} className={`inline ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={
              isMobile
                ? { opacity: 0, y: 10 }
                : { opacity: 0, y: 16, filter: 'blur(4px)' }
            }
            animate={
              isMobile
                ? { opacity: 1, y: 0 }
                : { opacity: 1, y: 0, filter: 'blur(0px)' }
            }
            transition={{
              duration: isMobile ? 0.36 : 0.52,
              delay: delay + index * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block mr-[0.28em] last:mr-0"
          >
            {word}
          </motion.span>
        ))}
      </span>
    </span>
  );
};
