// Static page content. Projects come from the database (see app/utils/plates.ts).
import type { TitleStyle } from '#shared/types/project'

export type { TitleStyle }

export interface TitleLine {
  text: string
  style: TitleStyle
}

export type PlateMedia =
  | { kind: 'image'; src: string; alt: string; phone?: boolean }
  | { kind: 'placeholder' }

export interface Plate {
  id?: string
  numeral: string
  numeralSide: 'left' | 'right'
  /** Small blueprint annotation. x/y are grid cells from the plate's top-left corner. */
  cross: { label: string; x: number; y: number }
  kicker?: string
  /** One grid cell tall per line. */
  title: TitleLine[]
  body: string
  chips: { label: string; highlight?: boolean }[]
  media: PlateMedia
  /** Media width / height in grid cells, e.g. '4 / 3' for a 4-column image 3 cells tall. */
  ratio: string
  /** Same, for small screens, where media is always 6 cells wide. */
  mobileRatio: string
  /** Link to the live product. Without it, no button is shown. */
  liveUrl?: string
  caption: string
  /** Grid column spans for the media and text blocks on desktop. */
  columns: { media: string; text: string }
  /** Push the text block down by this many grid cells. */
  textOffset: number
}

/** Portrait in the hero. While this is null, the hero shows a placeholder. */
// When the photo is ready: put it in public/img and use { src: '/img/portrait.jpg', alt: '…' }
export const heroPhoto: { src: string; alt: string } | null = null

export const about: Plate = {
  id: 'about',
  numeral: '00',
  numeralSide: 'left',
  cross: { label: 'X 07 / Y 01', x: 7, y: 1 },
  title: [
    { text: 'Who', style: 'outline' },
    { text: 'Builds', style: 'solid' },
    { text: 'This', style: 'solid' },
  ],
  body: 'I build interfaces that behave the way people expect them to and look like nothing else on the page. ICT student at Fontys, working mostly in React and React Native, usually somewhere between the design file and the build.',
  chips: [
    { label: 'Available for internship', highlight: true },
    { label: 'Eindhoven, NL' },
  ],
  media: { kind: 'placeholder' },
  ratio: '6 / 5',
  mobileRatio: '6 / 4',
  caption: 'Fig. 00 — Workspace',
  columns: { media: '1 / span 6', text: '8 / span 5' },
  textOffset: 1,
}

/** Each strip announces the section below it; the jump nav uses the same words. */
export const strips = {
  about: ['Manifest'],
  work: ['Discover'],
}

export interface JumpLink {
  href: string
  word: string
  dest: string
  bg: string
  fg: string
  /** Point the arrow up instead of right. */
  up?: boolean
}

export const jumpLinks: JumpLink[] = [
  { href: '#about', word: 'Manifest', dest: '00 / Who builds this', bg: 'var(--coral)', fg: 'var(--ink-deep)' },
  { href: '#work', word: 'Discover', dest: 'Selected work', bg: 'var(--ink-deep)', fg: 'var(--coral)' },
  { href: '#top', word: 'Ascend', dest: 'Back to the top', bg: 'var(--paper)', fg: 'var(--ink-deep)', up: true },
]

// TODO: replace with your real address and profile URLs.
export const contact = {
  email: 'hello@deshaedekker.nl',
  links: [
    { label: 'Github', href: 'https://github.com' },
    { label: 'Linkedin', href: 'https://linkedin.com' },
  ],
}
