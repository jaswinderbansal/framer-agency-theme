// components/ServiceRow.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ServiceRow — a single expandable row in a services list, numbered.
 * Use a list of these to build an agency's "What we do" section.
 *
 * <ServiceRow index="01" title="Brand Identity" description="..." />
 */
export function ServiceRow({ index, title, description }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ borderBottom: '1px solid var(--color-line)' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-6)',
          background: 'none',
          border: 'none',
          color: 'var(--color-paper)',
          cursor: 'pointer',
          padding: 'var(--space-6) 0',
          textAlign: 'left',
        }}
      >
        <span className="eyebrow" style={{ width: 32 }}>{index}</span>
        <span className="display-heading" style={{ fontSize: '1.5rem', flex: 1 }}>{title}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ fontSize: '1.5rem', color: 'var(--color-accent)' }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ paddingBottom: 'var(--space-6)', paddingLeft: 56, color: 'var(--color-paper-muted)', maxWidth: '60ch' }}>
              {description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ServiceRow;
