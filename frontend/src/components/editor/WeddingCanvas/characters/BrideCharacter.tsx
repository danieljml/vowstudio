import { BrideBodyType } from '../../../../types/character'
import { getBrideBodyStyle } from './bride/body'
import { getBrideHairStyle } from './bride/hair'
import { CharacterFace } from './shared/CharacterFace'
import type { CharacterMetrics, ResolvedBrideAppearance } from './types'

interface BrideCharacterProps {
  appearance: ResolvedBrideAppearance
  metrics: CharacterMetrics
  uid: string
  extendInnerArm: boolean
}

const BODY_SCALE: Record<BrideBodyType, number> = {
  slim: 0.95,
  normal: 1.0,
  chubby: 1.08,
}

export function BrideCharacter({ appearance, metrics }: BrideCharacterProps) {
  const { cheekRx, shoulderW } = metrics
  const BrideHair = getBrideHairStyle(appearance.hairStyle)
  const BrideBody = getBrideBodyStyle(appearance.body)

  return (
    <g>
      <BrideBody appearance={appearance} shoulderW={shoulderW} />
      <CharacterFace
        gender="female"
        hairColor={appearance.hairColor}
        skinShade={appearance.skinShade}
        showLashes
        skinColor={appearance.skinColor}
        cheekRx={cheekRx}
      />
      <BrideHair hair={appearance.hairColor} cheekRx={cheekRx} />
    </g>
  )
}
