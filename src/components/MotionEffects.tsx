import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * 1. Masked Slide-Up Text Reveal (Bidirectional scroll down & up)
 */
const MASKED_SLIDE_VARIANTS = {
  hidden: { y: '105%', opacity: 0 },
  visible: { y: '0%', opacity: 1 }
};

export const MaskedSlideUpText: React.FC<{
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  immediate?: boolean;
}> = ({ children, className = '', innerClassName = '', delay = 0, immediate = false }) => (
  <motion.span
    className={`inline-block overflow-hidden align-bottom ${className}`}
    initial="hidden"
    animate={immediate ? 'visible' : undefined}
    whileInView={immediate ? undefined : 'visible'}
    viewport={immediate ? undefined : { once: true, amount: 0.05 }}
  >
    <motion.span
      className={`inline-block will-change-transform ${innerClassName}`}
      variants={MASKED_SLIDE_VARIANTS}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  </motion.span>
);

/**
 * 2. Marker Highlight Behind Text (Animated pastel brush sweep)
 */
export const MarkerHighlightText: React.FC<{
  children: React.ReactNode;
  className?: string;
  highlightClassName?: string;
}> = ({
  children,
  className = '',
  highlightClassName = 'bg-accent-cream/95 dark:bg-accent-tangerine/30'
}) => (
  <span className={`relative inline-block px-3 py-0.5 ${className}`}>
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: 'left center' }}
      className={`absolute inset-0 rounded-2xl -z-10 ${highlightClassName}`}
    />
    <span className="relative z-10">{children}</span>
  </span>
);

/**
 * 3. Typewriter Effect with Blinking Cursor
 */
export const TypewriterText: React.FC<{
  phrases: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}> = ({
  phrases,
  className = '',
  typingSpeed = 42,
  deletingSpeed = 22,
  pauseMs = 2100
}) => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx] || '';
    let timer: number;

    if (!isDeleting && displayed.length < current.length) {
      timer = window.setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayed.length === current.length) {
      timer = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayed.length > 0) {
      timer = window.setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, deletingSpeed);
    } else {
      setIsDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }

    return () => window.clearTimeout(timer);
  }, [displayed, isDeleting, phraseIdx, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-[1.05em] ml-0.5 bg-accent-tangerine animate-pulse"
      />
    </span>
  );
};

/**
 * 4. Number Counting Animation with Ease-Out (re-triggers smoothly on scroll)
 */
export const CountUpNumber: React.FC<{
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}> = ({ value, prefix = '', suffix = '', durationMs = 900, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) {
      setDisplay(0);
      return;
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || value === 0) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

/**
 * 5. Rise Squiggle Underline (Editorial wavy SVG accent that draws on scroll)
 */
export const RiseSquiggleText: React.FC<{
  children: React.ReactNode;
  className?: string;
  strokeColor?: string;
}> = ({ children, className = '', strokeColor = 'var(--accent-stroke)' }) => (
  <span className={`relative inline-block pb-1.5 ${className}`}>
    <span>{children}</span>
    <svg
      aria-hidden="true"
      viewBox="0 0 160 12"
      preserveAspectRatio="none"
      className="absolute left-0 right-0 bottom-0 w-full h-2.5 overflow-visible pointer-events-none"
      fill="none"
    >
      <motion.path
        d="M2 8 Q 16 2, 32 8 T 64 8 T 96 8 T 128 8 T 158 6"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="220"
        initial={{ strokeDashoffset: 220, opacity: 0 }}
        whileInView={{ strokeDashoffset: 0, opacity: 0.9 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  </span>
);

/**
 * 6. Per-Letter Stagger Wave Animation
 */
export const LetterWaveText: React.FC<{
  text: string;
  className?: string;
  staggerSec?: number;
}> = ({ text, className = '', staggerSec = 0.022 }) => {
  const chars = Array.from(text);
  return (
    <motion.span
      role="img"
      className={`inline-flex flex-wrap justify-center ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerSec }
        }
      }}
      aria-label={text}
    >
      {chars.map((ch, idx) => (
        <motion.span
          key={`${idx}-${ch}`}
          aria-hidden="true"
          className="inline-block will-change-transform"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: [10, -4, 0],
              transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
            }
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </motion.span>
  );
};

/**
 * 7. Bidirectional Scroll Reveal Block (Masuk bertahap saat scroll bawah maupun atas)
 */
export const ScrollRevealBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}> = ({ children, className = '', delay = 0, yOffset = 18 }) => (
  <motion.div
    initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: false, amount: 0.14 }}
    transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
