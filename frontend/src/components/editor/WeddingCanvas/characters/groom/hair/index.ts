import type { HairStyleDef } from '../../types'
import { BuzzHair } from './BuzzHair'
import { ClassicHair } from './ClassicHair'
import { CurlyHair } from './CurlyHair'
import { QuiffHair } from './QuiffHair'
import { SlickHair } from './SlickHair'
import { WavyHair } from './WavyHair'

export const GROOM_HAIR_STYLES: Record<string, HairStyleDef> = {
  classic: ClassicHair,
  curly: CurlyHair,
  wavy: WavyHair,
  quiff: QuiffHair,
  buzz: BuzzHair,
  slick: SlickHair,
}

export function getGroomHairStyle(style: string): HairStyleDef {
  return GROOM_HAIR_STYLES[style] ?? ClassicHair
}
