// components/RevealText.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, lineReveal } from '../motion/presets';

/**
 * RevealText — animates each line of text up from behind a mask as it
 * scrolls into view. Pass an array of strings, one per line.
 *
 * <RevealText lines={["We build brands", "that move."]} />
 */
export function RevealText({ lines = [], as: Tag = 'h2', style }) {
  return (
    <Tag className="display-heading" style={{ fontSize: 'clamp(1.75rem, 4vw, 3.5rem)', color: 'var(--color-paper)', ...style }}>
      {lines.map((line, i) => (
        <span key={i} style={{ display: 'block', overflow: 'hidden' }}>
          <motion.span
            initial={lineReveal.initial}
            whileInView={lineReveal.animate}
            viewport={{ once: true }}
            transition={{ ...lineReveal.transition, delay: i * 0.08 }}
            style={{ display: 'block' }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export default RevealText;
