// theme/tokens.js
// Digital Agency theme: confident, kinetic, dark-first with one hot accent.

export const colors = {
  ink: '#0B0B0C',          // primary background
  inkRaised: '#141415',     // elevated dark surfaces
  paper: '#F4F2EC',         // primary text on dark / light surfaces
  paperMuted: '#A7A59C',    // secondary text on dark
  line: '#242325',          // hairline borders on dark
  accent: '#FF4314',        // kinetic orange — CTAs, links, highlights
  accentInk: '#2A0D03',     // text-on-accent
  pulse: '#D6FF3F',         // sparing secondary accent — hover/active states
  light: '#F4F2EC',         // light-mode background (for inverted sections)
  lightInk: '#0B0B0C',
};

export const typography = {
  fontDisplay: "'Space Grotesk', 'Inter', sans-serif",
  fontBody: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  fontMono: "'JetBrains Mono', 'SF Mono', Menlo, monospace",
  scale: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    md: '1.25rem',
    lg: '1.625rem',
    xl: '2.5rem',
    '2xl': '3.5rem',
    '3xl': '5.5rem',
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  tracking: {
    tight: '-0.03em',
    display: '-0.04em',
    eyebrow: '0.12em',
  },
};

export const space = {
  0: '0',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  28: '112px',
  36: '144px',
};

export const radius = {
  none: '0',
  sm: '4px',
  md: '8px',
  full: '999px',
};

export const theme = { colors, typography, space, radius };

export default theme;
