export type Discipline = 'Brand' | 'Web' | 'Motion' | 'Product'

export type FilterOption = 'All' | Discipline

export type ProjectLayoutVariant = 'wide' | 'feature-left' | 'feature-right' | 'split' | 'archive'

export interface ProjectMetric {
  label: string
  value: string
  note?: string
}

export interface ProjectVisual {
  src?: string
  alt: string
  aspectClass: string
  /** Subtle fallback editorial motif key while bespoke artwork is loading or swapped */
  motif: 'acoustics' | 'monolith' | 'vectra' | 'solis' | 'nocturne' | 'aether'
}

export interface Project {
  id: string
  index: string
  title: string
  client: string
  year: string
  location: string
  disciplines: Discipline[]
  summary: string
  brief: string
  approach: string
  outcomeNote: string
  deliverables: string[]
  role: string
  timeline: string
  layout: ProjectLayoutVariant
  featured: boolean
  isSampleConcept: true
  metrics: ProjectMetric[]
  visual: ProjectVisual
  galleryCaptions: string[]
}

export interface ServiceItem {
  id: string
  index: string
  title: string
  shortTag: string
  description: string
  deliverables: string[]
  timeline: string
  focusNote: string
}

export interface StudioMetric {
  id: string
  value: number
  suffix: string
  label: string
  caption: string
}

export interface NavItem {
  id: string
  index: string
  label: string
  href: `#${string}`
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface ProcessStage {
  index: string
  title: string
  summary: string
}

export interface StudioInfo {
  name: string
  subline: string
  tagline: string
  established: string
  availabilityLabel: string
  email: string
  cityLabel: string
  timeZone: string
  conceptDisclaimer: string
  navItems: NavItem[]
  socials: SocialLink[]
  process: ProcessStage[]
  metrics: StudioMetric[]
}
