import type { ResolvedBrideAppearance, ResolvedGroomAppearance } from './types'

export const BASE_HEIGHT_CM = 175
export const MIN_HEIGHT_SCALE = 0.82
export const MAX_HEIGHT_SCALE = 1.15
/** Coordenada Y exacta de la suela de los zapatos en el SVG */
export const GROUND_Y = 152

export const DEFAULT_HAIR_HIGHLIGHT = 'rgba(255, 255, 255, 0.28)'

export const DEFAULT_GROOM: ResolvedGroomAppearance = {
  gender: 'male',
  skinColor: '#f1c9a5',
  skinShade: '#cc9f7d',
  hairColor: '#2c221c',
  hairHighlight: DEFAULT_HAIR_HIGHLIGHT,
  hairStyle: 'classic',
  build: 'regular',
  heightCm: BASE_HEIGHT_CM,
  beard: 'none',
  suitColor: '#1f232b',
  suitLapelColor: '#2b303a',
  shirtColor: '#ffffff',
  shirtSeamColor: '#e9eef5',
  buttonColor: '#cbd5e1',
  shoeColor: '#14161a',
  tieType: 'bowtie',
  tieColor: '#111827',
  pocketSquareColor: '#ffffff',
}

export const DEFAULT_BRIDE: ResolvedBrideAppearance = {
  gender: 'female',
  skinColor: '#f1c9a5',
  skinShade: '#cc9f7d',
  hairColor: '#3b2618',
  hairHighlight: DEFAULT_HAIR_HIGHLIGHT,
  hairStyle: 'classic',
  build: 'regular',
  heightCm: 165,
  shoeColor: '#f8fafc',
  veilColor: '#f8fafc',
  bouquetColor: '#e11d48',
  dressColor: '#ffffff',
  dressStyle: 'classic',
}
