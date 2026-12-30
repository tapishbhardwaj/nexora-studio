import type { ServiceItem } from '../types/studio'

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-systems',
    index: '01',
    title: 'Brand Identity & Systems',
    shortTag: 'IDENTITY',
    description:
      'Cohesive visual worlds designed to hold their composure across print monographs, physical hardware, and fluid digital surfaces. Every grid, type pairing, and color rule earns its place.',
    deliverables: [
      'Visual Identity',
      'Typography Systems',
      'Art Direction',
      'Design Guidelines',
      'Editorial Packaging',
    ],
    timeline: '4–8 weeks',
    focusNote: 'Built for longevity over short-lived visual trends.',
  },
  {
    id: 'digital-web',
    index: '02',
    title: 'Digital Experience & Web',
    shortTag: 'EXPERIENCE',
    description:
      'Flagship websites, interactive monographs, and editorial storefronts paced like architecture. Clear narrative hierarchy, generous breathing room, and effortless navigation across every viewport.',
    deliverables: [
      'Flagship Websites',
      'Editorial UX',
      'Responsive Systems',
      'Interactive Portfolios',
      'Content Architecture',
    ],
    timeline: '6–10 weeks',
    focusNote: 'Every layout is composed for mobile restraint and widescreen tension.',
  },
  {
    id: 'motion-direction',
    index: '03',
    title: 'Art Direction & Motion',
    shortTag: 'MOTION',
    description:
      'Purposeful, weighted choreography inspired by physical matter — camera shutters, heavy paper, mechanical detents. Motion clarifies transitions and rewards attention without slowing the story.',
    deliverables: [
      'Motion Language',
      'Launch Sequences',
      'Scroll Choreography',
      '3D Art Direction',
      'Micro-Interactions',
    ],
    timeline: '3–6 weeks',
    focusNote: 'Reduced-motion parity is treated as a first-class design requirement.',
  },
  {
    id: 'design-engineering',
    index: '04',
    title: 'Design Engineering & UI',
    shortTag: 'ENGINEERING',
    description:
      'Clean, accessible frontend systems bridging design intent and production code. Tokenized styling, strict TypeScript architectures, and performance-tuned interfaces built for maintainability.',
    deliverables: [
      'React & TypeScript',
      'Tokenized CSS Systems',
      'Component Libraries',
      'WCAG AA Audits',
      'Performance Tuning',
    ],
    timeline: '4–12 weeks',
    focusNote: 'Shipped with semantic HTML, keyboard mastery, and zero unnecessary bloat.',
  },
]
