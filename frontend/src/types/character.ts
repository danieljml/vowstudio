export type CharacterBuild = 'slim' | 'medium' | 'gordito' | 'robusto'
export type GroomHairStyle = 'classic' | 'curly' | 'wavy' | 'quiff' | 'buzz' | 'slick'
export type BrideHairStyle = 'long_wavy' | 'sleek' | 'curly_full' | 'shoulder_wavy' | 'updo'
export type DressStyle = 'sweetheart' | 'mermaid' | 'offshoulder' | 'boatneck' | 'boho'
export type BrideBodyType = 'slim' | 'normal' | 'chubby'

export interface BaseCharacter {
  id: string
  name: string
  desc: string
  build: CharacterBuild
  skin: string
  skinShade: string
  hair: string
  hairHighlight: string
}

export interface GroomCharacter extends BaseCharacter {
  hairStyle: GroomHairStyle
  beard: 'none' | 'stubble' | 'full' | 'mustache'
  suit: string
  suitLapel: string
  tieType: 'bowtie' | 'tie'
  tieColor: string
  pocketSquare: string
}

export interface BrideCharacter extends BaseCharacter {
  hairStyle: BrideHairStyle
  freckles?: boolean
  dress: string
  dressShade: string
  dressStyle: DressStyle
  body: BrideBodyType
  bouquetColor: string
  bouquetDark: string
  ribbonColor: string
}

export type AnyCharacter = GroomCharacter | BrideCharacter