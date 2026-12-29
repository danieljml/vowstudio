import { getBrideHairStyle } from './bride/hair'
import { CharacterFace } from './shared/CharacterFace'
import type { CharacterMetrics, ResolvedBrideAppearance } from './types'

interface BrideCharacterProps {
  appearance: ResolvedBrideAppearance
  metrics: CharacterMetrics
  uid: string
  extendInnerArm: boolean
}

export function BrideCharacter({ appearance, metrics }: BrideCharacterProps) {
  const { cheekRx } = metrics
  const BrideHair = getBrideHairStyle(appearance.hairStyle)

  return (
    <g>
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