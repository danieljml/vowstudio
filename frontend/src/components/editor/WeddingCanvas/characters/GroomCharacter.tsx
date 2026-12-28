import { GroomBeard } from './groom/GroomBeard'
import { GroomSuit } from './groom/GroomSuit'
import { getGroomHairStyle } from './groom/hair'
import { CharacterFace } from './shared/CharacterFace'
import type { CharacterGender, CharacterMetrics, ResolvedGroomAppearance } from './types'

interface GroomCharacterProps {
  appearance: ResolvedGroomAppearance
  metrics: CharacterMetrics
  uid: string
  extendInnerArm: boolean
}

export function GroomCharacter({ appearance, metrics, uid, extendInnerArm }: GroomCharacterProps) {
  const { shoulderW, cheekRx } = metrics
  const Hair = getGroomHairStyle(appearance.hairStyle)

  const hairProps = {
    hair: appearance.hairColor,
    hairHighlight: appearance.hairHighlight,
    skinShade: appearance.skinShade,
    cheekRx,
    uid,
    beard: appearance.beard,
  }

  return (
    <g>
      <Hair.Back {...hairProps} />
      <GroomSuit appearance={appearance} shoulderW={shoulderW} extendInnerArm={extendInnerArm} />
      <CharacterFace
        gender={appearance.gender}
        hairColor={appearance.hairColor}
        skinShade={appearance.skinShade}
        skinColor={appearance.skinColor}
      />

      <Hair.Front {...hairProps} />
    </g>
  )
}
