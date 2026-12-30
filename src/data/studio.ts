import type { StudioInfo } from '../types/studio'

export const STUDIO_INFO: StudioInfo = {
  name: 'NEXORA',
  subline: 'STUDIO',
  tagline:
    'Brand systems, editorial web experiences, and motion craft for ambitious teams.',
  established: 'EST. 2021',
  availabilityLabel: 'ACCEPTING Q1–Q2 INQUIRIES',
  email: 'thedongamer91@gmail.com',
  cityLabel: 'COPENHAGEN · CONCEPT STUDIO',
  timeZone: 'Europe/Copenhagen',
  conceptDisclaimer:
    'Fictional agency showcase. All projects, clients, and metrics presented on this site are illustrative sample concepts.',
  navItems: [
    { id: 'work', index: '01', label: 'Work', href: '#work' },
    { id: 'services', index: '02', label: 'Services', href: '#services' },
    { id: 'about', index: '03', label: 'About', href: '#about' },
    { id: 'contact', index: '04', label: 'Contact', href: '#contact' },
  ],
  socials: [
    { label: 'X / Twitter', href: 'https://x.com', handle: '@nexorastudio' },
    { label: 'Instagram', href: 'https://instagram.com', handle: '@nexora.studio' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'nexora-studio' },
    { label: 'Dribbble', href: 'https://dribbble.com', handle: 'nexorastudio' },
  ],
  process: [
    {
      index: '01',
      title: 'Research',
      summary: 'Audience clarity, competitive mapping, and technical scoping before a single pixel moves.',
    },
    {
      index: '02',
      title: 'Direction',
      summary: 'Typographic voice, visual grammar, and motion principles codified as one editorial system.',
    },
    {
      index: '03',
      title: 'Craft',
      summary: 'Iterative interface design, bespoke imagery, and tactile micro-interactions refined in code.',
    },
    {
      index: '04',
      title: 'Ship',
      summary: 'Accessible, performant frontend engineering with documented tokens built to scale cleanly.',
    },
  ],
  metrics: [
    {
      id: 'projects',
      value: 42,
      suffix: '+',
      label: 'Concept Commissions',
      caption: 'Illustrative agency figure',
    },
    {
      id: 'awards',
      value: 14,
      suffix: '',
      label: 'Design Recognitions',
      caption: 'Illustrative agency figure',
    },
    {
      id: 'specialists',
      value: 9,
      suffix: '',
      label: 'Core Disciplines',
      caption: 'Design, motion & engineering',
    },
    {
      id: 'years',
      value: 5,
      suffix: '',
      label: 'Years Independent',
      caption: 'Illustrative timeline',
    },
  ],
}
