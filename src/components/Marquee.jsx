// components/Marquee.jsx
import React from 'react';
import { motion } from 'framer-motion';

/**
 * Marquee — infinite horizontal ticker, the agency theme's other signature
 * element. Used for client logos, service lists, or a single repeated
 * statement line. Duplicates content for a seamless loop.
 *
 * <Marquee speed={28}>Brand · Product · Motion · Web ·</Marquee>
 */
export function Marquee({ children, speed = 30, separator = '\u2022', style }) {
  return (
    <div
      style={{
        overflow: 'hidden',
        borderTop: '1px solid var(--color-line)',
        borderBottom: '1px solid var(--color-line)',
        padding: '20px 0',
        ...style,
      }}
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
        style={{ display: 'flex', width: 'max-content', whiteSpace: 'nowrap' }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 600,
              color: 'var(--color-paper-muted)',
              paddingRight: '40px',
            }}
          >
            {children} <span style={{ color: 'var(--color-accent)' }}>{separator}</span>{' '}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default Marquee;
