import aetherLabImg from '../assets/portfolio/aether-lab.jpg'
import kronosAcousticsImg from '../assets/portfolio/kronos-acoustics.jpg'
import monolithArchImg from '../assets/portfolio/monolith-architecture.jpg'
import nocturnePressImg from '../assets/portfolio/nocturne-press.jpg'
import solisAtelierImg from '../assets/portfolio/solis-atelier.jpg'
import vectraRoboticsImg from '../assets/portfolio/vectra-robotics.jpg'
import type { FilterOption, Project } from '../types/studio'

export const FILTER_OPTIONS: FilterOption[] = ['All', 'Brand', 'Web', 'Motion', 'Product']

export const PROJECTS: Project[] = [
  {
    id: 'kronos-acoustics',
    index: '01',
    title: 'KRONOS Acoustics',
    client: 'Kronos Audio GmbH (Fictional)',
    year: '2026',
    location: 'Munich',
    disciplines: ['Brand', 'Web', 'Motion'],
    summary:
      'Monolithic brand identity and editorial flagship for a studio reference loudspeaker engineered in anodized aluminum.',
    brief:
      'Kronos needed a digital presence capable of translating acoustic precision into silence, weight, and visual restraint ahead of its Series IV studio monitor concept launch.',
    approach:
      'We paired oversized architectural typography with low-key studio macro photography, restrained vermilion calibration markers, and a slow, scroll-paced technical monograph.',
    outcomeNote:
      'All metrics below are illustrative sample figures created to demonstrate case-study presentation.',
    deliverables: [
      'Brand System',
      'Editorial Web Flagship',
      'Launch Motion Direction',
      'Technical Spec Index',
    ],
    role: 'Strategy, Identity, Web & Motion',
    timeline: '10 Weeks (Illustrative)',
    layout: 'wide',
    featured: true,
    isSampleConcept: true,
    metrics: [
      { label: 'Waitlist Signups', value: '+184%', note: 'Illustrative' },
      { label: 'Avg. Session Depth', value: '4m 18s', note: 'Illustrative' },
      { label: 'Core Web Vitals', value: '99 / 100', note: 'Target Benchmark' },
    ],
    visual: {
      src: kronosAcousticsImg,
      alt: 'KRONOS Acoustics dark architectural speaker study with sculptural matte aluminum fins and subtle warm orange rim light',
      aspectClass: 'aspect-[16/9]',
      motif: 'acoustics',
    },
    galleryCaptions: [
      'Series IV acoustic baffle study in low-key charcoal light',
      'Monospaced specification system and modular grid layout',
    ],
  },
  {
    id: 'monolith-architecture',
    index: '02',
    title: 'MONOLITH Arch.',
    client: 'Monolith Practice (Fictional)',
    year: '2026',
    location: 'Zurich',
    disciplines: ['Web', 'Brand'],
    summary:
      'Digital archive and exhibition monograph for an architectural practice working primarily in raw concrete and charred timber.',
    brief:
      'The practice wanted an online portfolio that avoided loud agency gimmicks and instead behaved like a printed Swiss monograph — quiet margins, razor hairlines, and honest proportion.',
    approach:
      'Built around a strict 12-column index grid, alternating horizontal spreads with tall vertical studies so photography breathes as naturally as the buildings it depicts.',
    outcomeNote:
      'Illustrative concept metrics modeling reader engagement and editorial inquiry volume.',
    deliverables: [
      'Digital Monograph',
      'Archive Taxonomy',
      'Print-Inspired Grid System',
      'Responsive Web Build',
    ],
    role: 'Creative Direction & Engineering',
    timeline: '8 Weeks (Illustrative)',
    layout: 'feature-left',
    featured: true,
    isSampleConcept: true,
    metrics: [
      { label: 'Archive Views', value: '3.2×', note: 'Illustrative' },
      { label: 'Press Inquiries', value: '+92%', note: 'Illustrative' },
      { label: 'Bounce Reduction', value: '−38%', note: 'Illustrative' },
    ],
    visual: {
      src: monolithArchImg,
      alt: 'Brutalist concrete architectural interior bathed in narrow dramatic daylight slits casting crisp dark geometry',
      aspectClass: 'aspect-[4/3]',
      motif: 'monolith',
    },
    galleryCaptions: [
      'Concrete pavilion daylight geometry study',
      'Indexed archive filtering and typographic specimen sheet',
    ],
  },
  {
    id: 'vectra-robotics',
    index: '03',
    title: 'VECTRA Robotics',
    client: 'Vectra Systems Lab (Fictional)',
    year: '2025',
    location: 'Tokyo',
    disciplines: ['Product', 'Motion'],
    summary:
      'Precision hardware interface language and kinetic visual identity for an autonomous studio cinema rig.',
    brief:
      'Replace cluttered engineering telemetry with a calm, high-contrast visual system legible on dark soundstages at arm’s length.',
    approach:
      'We stripped dashboards back to hairline axes, tabular mono readouts, and a single electric orange warning/active state paired with tactile mechanical transitions.',
    outcomeNote:
      'Illustrative concept figures reflecting intended usability and operator clarity goals.',
    deliverables: [
      'Operator UI System',
      'Motion Spec',
      'Hardware Identity Marks',
      'Interactive Prototype',
    ],
    role: 'Product Design & Motion',
    timeline: '12 Weeks (Illustrative)',
    layout: 'feature-right',
    featured: true,
    isSampleConcept: true,
    metrics: [
      { label: 'Task Scan Speed', value: '−41%', note: 'Illustrative' },
      { label: 'Low-Light Contrast', value: '6.2:1+', note: 'Design Spec' },
      { label: 'Operator Errors', value: '−29%', note: 'Illustrative' },
    ],
    visual: {
      src: vectraRoboticsImg,
      alt: 'Precision matte-black robotic camera arm joint in dramatic studio lighting with fine orange laser calibration highlight',
      aspectClass: 'aspect-[4/5]',
      motif: 'vectra',
    },
    galleryCaptions: [
      'Matte-black actuator assembly with orange axis marker',
      'Telemetry typography engineered for zero flicker in low light',
    ],
  },
  {
    id: 'solis-atelier',
    index: '04',
    title: 'SOLIS Atelier',
    client: 'Solis Optical Maison (Fictional)',
    year: '2025',
    location: 'Milan',
    disciplines: ['Brand', 'Web'],
    summary:
      'Sculptural eyewear maison reimagined through high-contrast chiaroscuro photography and a minimalist digital flagship.',
    brief:
      'Position a small-batch acetate eyewear atelier alongside architectural fashion houses without resorting to ornate luxury clichés.',
    approach:
      'Generous dark negative space frames titanium hinges and curved glass silhouettes, turning the catalog into an unhurried editorial sequence.',
    outcomeNote:
      'Illustrative sample performance numbers demonstrating retail concept framing.',
    deliverables: [
      'Art Direction',
      'Packaging Typography',
      'Flagship Experience',
      'Lookbook System',
    ],
    role: 'Brand & Digital Direction',
    timeline: '7 Weeks (Illustrative)',
    layout: 'split',
    featured: true,
    isSampleConcept: true,
    metrics: [
      { label: 'Lookbook Completion', value: '74%', note: 'Illustrative' },
      { label: 'Appointment Bookings', value: '+64%', note: 'Illustrative' },
      { label: 'Mobile Conversion', value: '2.1×', note: 'Illustrative' },
    ],
    visual: {
      src: solisAtelierImg,
      alt: 'Sculptural matte-black architectural eyewear frame resting on dark basalt stone with dramatic rim lighting and subtle orange reflection',
      aspectClass: 'aspect-[16/10]',
      motif: 'solis',
    },
    galleryCaptions: [
      'Basalt plinth product study under single-source key light',
      'Editorial collection index with hairline rule separation',
    ],
  },
  {
    id: 'nocturne-press',
    index: '05',
    title: 'NOCTURNE Press',
    client: 'Nocturne Editions (Fictional)',
    year: '2025',
    location: 'Berlin',
    disciplines: ['Brand', 'Web'],
    summary:
      'Editorial identity and limited-run release calendar for an independent darkroom photography publisher.',
    brief:
      'Give collectors a serene way to inspect cloth-bound editions, paper stock notes, and numbered release drops.',
    approach:
      'Designed around exposed bibliographic metadata, restrained off-white paper contrasts, and instant keyboard-friendly catalog browsing.',
    outcomeNote: 'Illustrative archive sample entry.',
    deliverables: ['Visual Identity', 'Edition Catalog', 'Typography Guide'],
    role: 'Identity & Web',
    timeline: '6 Weeks (Illustrative)',
    layout: 'archive',
    featured: false,
    isSampleConcept: true,
    metrics: [
      { label: 'First-Run Sellout', value: '48 hrs', note: 'Illustrative' },
      { label: 'Repeat Readers', value: '61%', note: 'Illustrative' },
    ],
    visual: {
      src: nocturnePressImg,
      alt: 'Minimal monochrome editorial monograph publication stack in dim architectural lighting',
      aspectClass: 'aspect-[16/10]',
      motif: 'nocturne',
    },
    galleryCaptions: ['Cloth-bound monograph typography system'],
  },
  {
    id: 'aether-lab',
    index: '06',
    title: 'AETHER Lab',
    client: 'Aether Research Group (Fictional)',
    year: '2024',
    location: 'Stockholm',
    disciplines: ['Product', 'Motion'],
    summary:
      'Data visualization grammar and calm ambient UI system for an acoustic and environmental sensing lab.',
    brief:
      'Transform dense sensor streams into poised visual signals suitable for gallery displays and engineering workstations.',
    approach:
      'Paired tabular mono scales with restrained single-accent anomaly alerts and zero decorative chart clutter.',
    outcomeNote: 'Illustrative archive sample entry.',
    deliverables: ['Design Language', 'Motion Prototypes', 'Token System'],
    role: 'Design Systems & Motion',
    timeline: '9 Weeks (Illustrative)',
    layout: 'archive',
    featured: false,
    isSampleConcept: true,
    metrics: [
      { label: 'Shared Tokens', value: '140+', note: 'Illustrative' },
      { label: 'Render Budget', value: '60 fps', note: 'Design Spec' },
    ],
    visual: {
      src: aetherLabImg,
      alt: 'Abstract monochrome waveform geometry on deep charcoal ground with single orange signal line',
      aspectClass: 'aspect-[16/10]',
      motif: 'aether',
    },
    galleryCaptions: ['Minimal signal language for gallery telemetry'],
  },
]
