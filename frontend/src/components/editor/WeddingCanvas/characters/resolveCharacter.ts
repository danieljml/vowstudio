import type { BrideCharacter, GroomCharacter } from '../../../../types/character'
import { shiftHexLightness } from './colorUtils'
import { DEFAULT_BRIDE, DEFAULT_GROOM } from './defaults'
import type {
  BrideAppearanceProps,
  GroomAppearanceProps,
  ResolvedBrideAppearance,
  ResolvedGroomAppearance,
} from './types'

export function resolveGroomProps(props: GroomAppearanceProps, preset?: GroomCharacter): ResolvedGroomAppearance {
  const skinColor = props.skinColor ?? preset?.skin ?? DEFAULT_GROOM.skinColor
  const suitColor = props.suitColor ?? preset?.suit ?? DEFAULT_GROOM.suitColor
  const shirtColor = props.shirtColor ?? DEFAULT_GROOM.shirtColor

  return {
    gender: 'male',
    skinColor,
    skinShade: props.skinShade ?? preset?.skinShade ?? shiftHexLightness(skinColor, -0.15),
    hairColor: props.hairColor ?? preset?.hair ?? DEFAULT_GROOM.hairColor,
    hairHighlight: props.hairHighlight ?? preset?.hairHighlight ?? DEFAULT_GROOM.hairHighlight,
    hairStyle: props.hairStyle ?? preset?.hairStyle ?? DEFAULT_GROOM.hairStyle,
    build: props.build ?? preset?.build ?? DEFAULT_GROOM.build,
    heightCm: props.heightCm ?? DEFAULT_GROOM.heightCm,
    beard: props.beard ?? preset?.beard ?? DEFAULT_GROOM.beard,
    suitColor,
    suitLapelColor: props.suitLapelColor ?? preset?.suitLapel ?? shiftHexLightness(suitColor, 0.08),
    shirtColor,
    shirtSeamColor: props.shirtSeamColor ?? shiftHexLightness(shirtColor, -0.08),
    buttonColor: props.buttonColor ?? shiftHexLightness(shirtColor, -0.18),
    shoeColor: props.shoeColor ?? DEFAULT_GROOM.shoeColor,
    tieType: props.tieType ?? preset?.tieType ?? DEFAULT_GROOM.tieType,
    tieColor: props.tieColor ?? preset?.tieColor ?? DEFAULT_GROOM.tieColor,
    pocketSquareColor: props.pocketSquareColor ?? preset?.pocketSquare ?? DEFAULT_GROOM.pocketSquareColor,
  }
}

export function resolveBrideProps(props: BrideAppearanceProps, preset?: BrideCharacter): ResolvedBrideAppearance {
  const skinColor = props.skinColor ?? preset?.skin ?? DEFAULT_BRIDE.skinColor

  return {
    skinColor,
    skinShade: props.skinShade ?? preset?.skinShade ?? shiftHexLightness(skinColor, -0.15),
    hairColor: props.hairColor ?? preset?.hair ?? DEFAULT_BRIDE.hairColor,
    hairHighlight: props.hairHighlight ?? preset?.hairHighlight ?? DEFAULT_BRIDE.hairHighlight,
    hairStyle: props.hairStyle ?? preset?.hairStyle ?? DEFAULT_BRIDE.hairStyle,
    build: props.build ?? preset?.build ?? DEFAULT_BRIDE.build,
    heightCm: props.heightCm ?? DEFAULT_BRIDE.heightCm,
    shoeColor: props.shoeColor ?? DEFAULT_BRIDE.shoeColor,
    dressColor: props.dressColor ?? DEFAULT_BRIDE.dressColor,
    veilColor: props.veilColor ?? DEFAULT_BRIDE.veilColor,
    bouquetColor: props.bouquetColor ?? DEFAULT_BRIDE.bouquetColor,
    dressStyle: props.dressStyle ?? DEFAULT_BRIDE.dressStyle,
  }
}
