// index.js — single entry point for the Digital Agency theme
import './theme/variables.css';

export { theme, colors, typography, space, radius } from './theme/tokens';
export * from './motion/presets';

export { MagneticButton } from './components/MagneticButton';
export { Marquee } from './components/Marquee';
export { Hero } from './components/Hero';
export { WorkCard } from './components/WorkCard';
export { ServiceRow } from './components/ServiceRow';
export { RevealText } from './components/RevealText';
export { Navbar } from './components/Navbar';
