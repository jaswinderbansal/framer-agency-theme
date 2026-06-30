// example/App.jsx — a full agency landing page assembled from the theme
import React from 'react';
import {
  Navbar,
  Hero,
  Marquee,
  RevealText,
  WorkCard,
  ServiceRow,
  MagneticButton,
} from '../src/index';

export default function App() {
  return (
    <div>
      <Navbar
        logo="Vantage"
        links={[
          { label: 'Work', href: '#work' },
          { label: 'Services', href: '#services' },
          { label: 'Studio', href: '#studio' },
        ]}
        ctaLabel="Start a project"
      />

      <Hero
        eyebrow="Digital Product Studio — Est. 2019"
        headline="We build brands that move."
        subhead="Vantage partners with founders to design and ship brand, product, and web work that performs as well as it looks."
        ctaLabel="See our work"
      />

      <Marquee speed={26}>BRAND IDENTITY — PRODUCT DESIGN — WEB DEVELOPMENT — MOTION</Marquee>

      <section id="work" style={{ padding: 'var(--space-28) var(--space-8)' }}>
        <RevealText lines={['Selected work,', 'shipped recently.']} />
        <div
          style={{
            marginTop: 'var(--space-12)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--space-8)',
          }}
        >
          <WorkCard title="Nordhaus — Brand & Web" tag="Branding" />
          <WorkCard title="Field — Product Design" tag="Product" />
          <WorkCard title="Loop — Launch Film" tag="Motion" />
        </div>
      </section>

      <section id="services" style={{ padding: '0 var(--space-8) var(--space-28)' }}>
        <RevealText lines={['What we do.']} />
        <div style={{ marginTop: 'var(--space-8)' }}>
          <ServiceRow
            index="01"
            title="Brand Identity"
            description="Naming, visual systems, and guidelines built to scale across every surface."
          />
          <ServiceRow
            index="02"
            title="Web & Product"
            description="Marketing sites and product interfaces designed and engineered in-house."
          />
          <ServiceRow
            index="03"
            title="Motion & Film"
            description="Launch films, product animation, and motion systems for digital brands."
          />
        </div>
      </section>

      <section
        id="studio"
        style={{
          padding: 'var(--space-28) var(--space-8)',
          textAlign: 'center',
          borderTop: '1px solid var(--color-line)',
        }}
      >
        <RevealText as="h2" lines={['Got a project in mind?']} style={{ display: 'inline-block' }} />
        <div style={{ marginTop: 'var(--space-10)' }}>
          <MagneticButton>Get in touch</MagneticButton>
        </div>
      </section>
    </div>
  );
}
