// components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { heroReveal } from '../motion/presets';
import { MagneticButton } from './MagneticButton';

/**
 * Hero — full-bleed dark hero with an oversized display headline, an eyebrow
 * label, and a magnetic CTA. The headline is the thesis of the page.
 */
export function Hero({ eyebrow, headline, subhead, ctaLabel, onCta }) {
  return (
    <section
      style={{
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 var(--space-8)',
        background: 'var(--color-ink)',
      }}
    >
      {eyebrow && (
        <motion.div {...heroReveal} className="eyebrow" style={{ marginBottom: 'var(--space-6)' }}>
          {eyebrow}
        </motion.div>
      )}
      <motion.h1
        {...heroReveal}
        transition={{ ...heroReveal.transition, delay: 0.08 }}
        className="display-heading"
        style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', color: 'var(--color-paper)', maxWidth: '16ch' }}
      >
        {headline}
      </motion.h1>
      {subhead && (
        <motion.p
          {...heroReveal}
          transition={{ ...heroReveal.transition, delay: 0.16 }}
          style={{
            marginTop: 'var(--space-6)',
            fontSize: '1.125rem',
            color: 'var(--color-paper-muted)',
            maxWidth: '48ch',
          }}
        >
          {subhead}
        </motion.p>
      )}
      {ctaLabel && (
        <motion.div
          {...heroReveal}
          transition={{ ...heroReveal.transition, delay: 0.24 }}
          style={{ marginTop: 'var(--space-10)' }}
        >
          <MagneticButton onClick={onCta}>{ctaLabel}</MagneticButton>
        </motion.div>
      )}
    </section>
  );
}

export default Hero;
