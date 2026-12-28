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

  return (
    <g>
      <CharacterFace
        gender="female"
        hairColor={appearance.hairColor}
        skinShade={appearance.skinShade}
        showLashes
        skinColor={appearance.skinColor}
      />
    </g>
  )
}
