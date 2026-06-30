// components/Navbar.jsx
import React from 'react';
import { MagneticButton } from './MagneticButton';

/**
 * Navbar — transparent dark navbar with a mono-set nav and a small magnetic
 * CTA on the right.
 */
export function Navbar({ logo, links = [], ctaLabel, onCta, style }) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--space-6) var(--space-8)',
        background: 'transparent',
        ...style,
      }}
    >
      <div className="display-heading" style={{ fontSize: '1.25rem', color: 'var(--color-paper)' }}>
        {logo}
      </div>
      <nav style={{ display: 'flex', gap: 'var(--space-8)' }}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="eyebrow"
            style={{ color: 'var(--color-paper-muted)', textDecoration: 'none' }}
          >
            {link.label}
          </a>
        ))}
      </nav>
      {ctaLabel && (
        <MagneticButton
          onClick={onCta}
          style={{ padding: '10px 22px', fontSize: '0.8rem' }}
        >
          {ctaLabel}
        </MagneticButton>
      )}
    </header>
  );
}

export default Navbar;
