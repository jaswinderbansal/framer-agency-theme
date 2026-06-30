// components/WorkCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { cardHover, underlineGrow } from '../motion/presets';

/**
 * WorkCard — portfolio/case-study tile. Image lifts slightly on hover, title
 * gets an animated underline. Designed for an asymmetric CSS grid layout.
 *
 * <WorkCard image="/work/01.jpg" title="Nordic — Brand & Web" tag="Branding" />
 */
export function WorkCard({ image, title, tag, href = '#', style }) {
  return (
    <motion.a
      href={href}
      initial="rest"
      whileHover="hover"
      animate="rest"
      style={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
        ...style,
      }}
    >
      <motion.div
        variants={cardHover}
        style={{
          aspectRatio: '4 / 3',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          background: image ? `center / cover no-repeat url(${image})` : 'var(--color-ink-raised)',
          border: '1px solid var(--color-line)',
        }}
      />
      <div style={{ marginTop: 'var(--space-4)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <span style={{ position: 'relative', display: 'inline-block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.1rem', color: 'var(--color-paper)' }}>
            {title}
            <motion.span
              variants={underlineGrow}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: -2,
                height: 1,
                background: 'var(--color-accent)',
                transformOrigin: 'left',
              }}
            />
          </span>
        </div>
        {tag && <span className="eyebrow">{tag}</span>}
      </div>
    </motion.a>
  );
}

export default WorkCard;
