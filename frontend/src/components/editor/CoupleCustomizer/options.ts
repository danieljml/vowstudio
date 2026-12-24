import type {
  BrideAppearanceProps,
  BrideDressStyle,
  CharacterBuild,
  GroomAppearanceProps,
} from '../WeddingCanvas/characters/types'

export const HAIR_COLORS = [
  { id: 'blonde', label: 'Rubio', hex: '#f2d58b' },
  { id: 'light-brown', label: 'Castaño claro', hex: '#a67449' },
  { id: 'dark-brown', label: 'Castaño oscuro', hex: '#5b3a22' },
  { id: 'black', label: 'Negro', hex: '#1b1a1d' },
  { id: 'auburn', label: 'Pelirrojo', hex: '#8e2c1d' },
  { id: 'gray', label: 'Gris claro', hex: '#c0c2c6' },
  {
    id: 'silver',
    label: 'Platinado',
    hex: '#9ca3af',
    swatchBg: 'linear-gradient(135deg, #4b5563 0%, #e5e7eb 100%)',
  },
] as const

export const SKIN_TONES = [
  { id: 'porcelain', label: 'Porcelana', hex: '#f7dfd0' },
  { id: 'light', label: 'Clara', hex: '#ecc4a6' },
  { id: 'warm-light', label: 'Media clara', hex: '#dfa881' },
  { id: 'tan', label: 'Trigueña', hex: '#c58863' },
  { id: 'brown', label: 'Morena', hex: '#8f5b3f' },
  { id: 'deep', label: 'Oscura', hex: '#613c2a' },
] as const

export const BRIDE_HAIR_OPTIONS = [
  { id: 'straight', label: 'Lacio/Suelto' },
  { id: 'wavy', label: 'Ondulado' },
  { id: 'updo', label: 'Recogido' },
  { id: 'braid', label: 'Trenza/Moño' },
] as const

export const GROOM_HAIR_OPTIONS = [
  { id: 'classic', label: 'Clásico/Barba', defaultBeard: 'full' as const },
  { id: 'wavy', label: 'Ondulado' },
  { id: 'quiff', label: 'Tupé' },
  { id: 'buzz', label: 'Rapado' },
] as const

export const DRESS_STYLES: ReadonlyArray<{ id: BrideDressStyle; label: string }> = [
  { id: 'classic', label: 'Clásico' },
  { id: 'mermaid', label: 'Sirena' },
  { id: 'princess', label: 'Princesa' },
]

export const DRESS_COLORS = [
  { id: 'white', label: 'Blanco puro', hex: '#ffffff' },
  { id: 'ivory', label: 'Marfil', hex: '#faf3e0' },
  { id: 'champagne', label: 'Champán', hex: '#e6d5bc' },
  { id: 'blush', label: 'Rosa pastel', hex: '#f4cfd6' },
] as const

export const SUIT_COLORS = [
  { id: 'charcoal', label: 'Negro carbón', hex: '#2f2f35' },
  { id: 'navy', label: 'Azul marino', hex: '#1d3557' },
  { id: 'slate', label: 'Gris pizarra', hex: '#64748b' },
  { id: 'beige', label: 'Beige arena', hex: '#d6cbb8' },
  { id: 'forest', label: 'Verde bosque', hex: '#2d5a43' },
] as const

export const TIE_OPTIONS = [
  { id: 'bowtie', label: 'Moño' },
  { id: 'tie', label: 'Corbata' },
] as const

export const BEARD_OPTIONS = [
  { id: 'none', label: 'Sin barba' },
  { id: 'stubble', label: 'Tres días' },
  { id: 'mustache', label: 'Bigote' },
  { id: 'full', label: 'Completa' },
] as const

export const BRIDE_BUILD_OPTIONS: ReadonlyArray<{ id: CharacterBuild; label: string }> = [
  { id: 'slim', label: 'Delgada' },
  { id: 'regular', label: 'Media' },
  { id: 'robusto', label: 'Robusta' },
  { id: 'gordito', label: 'Gordita' },
]

export const GROOM_BUILD_OPTIONS: ReadonlyArray<{ id: CharacterBuild; label: string }> = [
  { id: 'slim', label: 'Delgado' },
  { id: 'regular', label: 'Medio' },
  { id: 'robusto', label: 'Robusto' },
  { id: 'gordito', label: 'Gordito' },
]

export const HEIGHT_LIMITS = {
  bride: { min: 145, max: 195, defaultCm: 165 },
  groom: { min: 155, max: 200, defaultCm: 175 },
} as const

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function createRandomOverrides(includeBody = false): {
  brideOverrides: BrideAppearanceProps
  groomOverrides: GroomAppearanceProps
} {
  const randomHair = pickRandom(GROOM_HAIR_OPTIONS)
  const brideOverrides: BrideAppearanceProps = {
    hairStyle: pickRandom(BRIDE_HAIR_OPTIONS).id,
    hairColor: pickRandom(HAIR_COLORS).hex,
    skinColor: pickRandom(SKIN_TONES).hex,
    dressStyle: pickRandom(DRESS_STYLES).id,
    dressColor: pickRandom(DRESS_COLORS).hex,
    ...(includeBody
      ? {
          build: pickRandom(BRIDE_BUILD_OPTIONS).id,
          heightCm: 155 + Math.floor(Math.random() * 24),
        }
      : {}),
  }
  const groomOverrides: GroomAppearanceProps = {
    hairStyle: randomHair.id,
    beard: randomHair.id === 'classic' ? 'full' : pickRandom(BEARD_OPTIONS).id,
    hairColor: pickRandom(HAIR_COLORS).hex,
    skinColor: pickRandom(SKIN_TONES).hex,
    suitColor: pickRandom(SUIT_COLORS).hex,
    tieType: pickRandom(TIE_OPTIONS).id,
    ...(includeBody
      ? {
          build: pickRandom(GROOM_BUILD_OPTIONS).id,
          heightCm: 165 + Math.floor(Math.random() * 24),
        }
      : {}),
  }
  return { brideOverrides, groomOverrides }
}
