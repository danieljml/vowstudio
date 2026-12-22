export type CharacterBuild = 'slim' | 'medium' | 'gordito' | 'robusto';
export type GroomHairStyle = 'swept' | 'curly' | 'short' | 'textured' | 'neat';
export type BrideHairStyle = 'long_wavy' | 'sleek' | 'curly_full' | 'shoulder_wavy' | 'updo';
export type DressStyle = 'sweetheart' | 'vneck' | 'offshoulder' | 'boatneck' | 'boho';

export interface BaseCharacter {
  id: string;
  name: string;
  desc: string;
  build: CharacterBuild;
  skin: string;
  skinShade: string;
  hair: string;
  hairHighlight: string;
}

export interface GroomCharacter extends BaseCharacter {
  hairStyle: GroomHairStyle;
  beard: 'none' | 'stubble' | 'full';
  suit: string;
  suitLapel: string;
  tieType: 'bowtie' | 'tie';
  tieColor: string;
  pocketSquare: string;
}

export interface BrideCharacter extends BaseCharacter {
  hairStyle: BrideHairStyle;
  freckles?: boolean;
  dress: string;
  dressShade: string;
  dressStyle: DressStyle;
  bouquetColor: string;
  bouquetDark: string;
  ribbonColor: string;
}

export type AnyCharacter = GroomCharacter | BrideCharacter;