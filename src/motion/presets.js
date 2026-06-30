// motion/presets.js
// Confident, kinetic motion — punchier easing and bigger travel distances
// than a minimal theme, but still purposeful, not random.

export const easeKinetic = [0.22, 1, 0.36, 1]; // snappy deceleration
export const easeSharp = [0.65, 0, 0.35, 1];    // fast in/out, used for marquee + reveals

export const durations = {
  fast: 0.2,
  base: 0.45,
  slow: 0.8,
};

export const heroReveal = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: durations.slow, ease: easeKinetic },
};

export const lineReveal = {
  initial: { y: '110%' },
  animate: { y: 0 },
  transition: { duration: durations.base, ease: easeKinetic },
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0) => ({
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: '-15% 0px' },
  variants: {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
  },
});

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: durations.base, ease: easeKinetic } },
};

export const cardHover = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: durations.fast, ease: easeKinetic } },
};

export const underlineGrow = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1, transition: { duration: durations.fast, ease: easeSharp } },
};
