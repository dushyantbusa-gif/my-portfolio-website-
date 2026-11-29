import React from 'react';
import { motion } from 'motion/react';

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
  const words = text.split(' ');

  if (mode === 'chars') {
    let charIndex = 0;
    return (
      <span key={replayKey} className={`inline-block ${className}`} aria-label={text}>
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
            {word.split('').map((char, cIdx) => {
              const currentIndex = charIndex++;
              return (
                <motion.span
                  key={cIdx}
                  initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.48,
                    delay: delay + currentIndex * (stagger * 0.55),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block will-change-transform"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span key={replayKey} className={`inline ${className}`} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.52,
            delay: delay + index * stagger,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block mr-[0.28em] last:mr-0 will-change-transform"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};
