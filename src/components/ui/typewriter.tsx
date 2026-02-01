'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TypewriterProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseBeforeDelete?: number;
  pauseBeforeType?: number;
  className?: string;
}

export function Typewriter({
  phrases,
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseBeforeDelete = 1500,
  pauseBeforeType = 500,
  className = '',
}: TypewriterProps) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentPhrase = phrases[currentPhraseIndex];

  const tick = useCallback(() => {
    if (isPaused) return;

    if (!isDeleting) {
      // Typing
      if (displayText.length < currentPhrase.length) {
        setDisplayText(currentPhrase.slice(0, displayText.length + 1));
      } else {
        // Finished typing, pause before deleting
        setIsPaused(true);
        setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, pauseBeforeDelete);
      }
    } else {
      // Deleting
      if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        // Finished deleting, move to next phrase
        setIsDeleting(false);
        setIsPaused(true);
        setTimeout(() => {
          setIsPaused(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }, pauseBeforeType);
      }
    }
  }, [displayText, isDeleting, isPaused, currentPhrase, pauseBeforeDelete, pauseBeforeType, phrases.length]);

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, typingSpeed, deletingSpeed]);

  // Calculate max width to prevent layout shift
  const maxLength = Math.max(...phrases.map(p => p.length));

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span 
        className="inline-block"
        style={{ minWidth: `${maxLength * 0.6}em` }}
      >
        <span className="text-gradient">{displayText}</span>
        <motion.span
          className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-baseline"
          animate={{ opacity: [1, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          style={{ verticalAlign: 'baseline', marginBottom: '-0.1em' }}
        />
      </span>
    </span>
  );
}
