// components/MagneticButton.jsx
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * MagneticButton — the agency theme's signature interaction. The button's
 * label is pulled slightly toward the cursor within its bounds, and snaps
 * back with a spring on mouse leave. Strength is intentionally subtle.
 *
 * <MagneticButton href="#contact">Start a project</MagneticButton>
 */
export function MagneticButton({ children, as = 'button', strength = 0.35, style, ...props }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setPos({ x, y });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const Comp = motion[as] || motion.button;

  return (
    <Comp
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.4 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: '0.95rem',
        letterSpacing: '-0.01em',
        background: 'var(--color-accent)',
        color: 'var(--color-accent-ink)',
        border: 'none',
        borderRadius: 'var(--radius-full)',
        padding: '16px 32px',
        cursor: 'pointer',
        willChange: 'transform',
        ...style,
      }}
      {...props}
    >
      {children}
    </Comp>
  );
}

export default MagneticButton;
