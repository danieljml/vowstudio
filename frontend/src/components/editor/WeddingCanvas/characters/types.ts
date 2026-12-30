import type { ComponentType } from 'react'
import type { BodyType, BrideCharacter, GroomCharacter } from '../../../../types/character'

export type CharacterGender = 'male' | 'female'
export type CharacterBuild = 'slim' | 'regular' | 'robusto' | 'gordito' | (string & {})
export { DEFAULT_HAIR_HIGHLIGHT } from './defaults'

export interface CharacterMetrics {
  shoulderW: number
  cheekRx: number
  skirtW: number
}

/** Props editables compartidas entre novio, novia y futuros personajes */
export interface SharedAppearanceProps {
  skinColor?: string
  skinShade?: string
  hairColor?: string
  hairHighlight?: string
  hairStyle?: string
  build?: CharacterBuild
  /** Altura en centímetros (base: 175 cm). Solo afecta el lienzo completo, no portraitOnly */
  heightCm?: number
  shoeColor?: string
}

/** Props editables específicas del novio */
export interface GroomAppearanceProps extends SharedAppearanceProps {
  beard?: GroomCharacter['beard']
  suitColor?: string
  suitLapelColor?: string
  shirtColor?: string
  shirtSeamColor?: string
  buttonColor?: string
  tieType?: GroomCharacter['tieType']
  tieColor?: string
  pocketSquareColor?: string
}

/** Props editables específicas de la novia (listo para ampliar) */
export interface BrideAppearanceProps extends SharedAppearanceProps {
  dressColor?: string
  veilColor?: string
  bouquetColor?: string
}

export interface FlatVectorCharacterProps extends GroomAppearanceProps, BrideAppearanceProps {
  /** Preset base opcional (compatibilidad con galerías/datos guardados) */
  character?: GroomCharacter | BrideCharacter
  gender?: CharacterGender
  portraitOnly?: boolean
  className?: string
  poseClass?: string
  extendInnerArm?: boolean
}

/** Estado final garantizado (sin undefined) que consumen los componentes SVG */
export interface ResolvedGroomAppearance {
  skinColor: string
  skinShade: string
  hairColor: string
  hairHighlight: string
  hairStyle: string
  build: CharacterBuild
  heightCm: number
  beard: GroomCharacter['beard']
  suitColor: string
  suitLapelColor: string
  shirtColor: string
  shirtSeamColor: string
  buttonColor: string
  shoeColor: string
  tieType: GroomCharacter['tieType']
  tieColor: string
  pocketSquareColor: string
  gender: CharacterGender
  body: BodyType
}

export interface ResolvedBrideAppearance {
  skinColor: string
  skinShade: string
  hairColor: string
  hairHighlight: string
  hairStyle: string
  build: CharacterBuild
  body: BodyType
  heightCm: number
  shoeColor: string
  dressColor: string
  veilColor: string
  bouquetColor: string
  gender: CharacterGender
}

export interface GroomHairProps {
  hair: string
  hairHighlight?: string
  skinShade: string
  cheekRx: number
  uid: string
  beard?: GroomCharacter['beard']
}

export interface CharacterHairProps {
  hairColor: string
  highlight?: string
  cheekRx: number
}

export interface HairStyleDef<T = CharacterHairProps> {
  Back: ComponentType<T>
  Front: ComponentType<T>
}

export type BrideDressStyle = 'classic' | 'mermaid' | 'princess'

export interface BrideAppearanceProps extends SharedAppearanceProps {
  dressColor?: string
  dressStyle?: BrideDressStyle
  veilColor?: string
  bouquetColor?: string
}

export interface ResolvedBrideAppearance {
  skinColor: string
  skinShade: string
  hairColor: string
  hairHighlight: string
  hairStyle: string
  build: CharacterBuild
  heightCm: number
  shoeColor: string
  dressColor: string
  dressStyle: BrideDressStyle
  veilColor: string
  bouquetColor: string
}
