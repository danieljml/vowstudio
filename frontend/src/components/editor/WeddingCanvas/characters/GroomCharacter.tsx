import { getGroomBodyStyle } from './groom/body'
import { getGroomHairStyle } from './groom/hair'
import { CharacterFace } from './shared/CharacterFace'
import type { CharacterMetrics, ResolvedGroomAppearance } from './types'

interface GroomCharacterProps {
  appearance: ResolvedGroomAppearance
  metrics: CharacterMetrics
  uid: string
  extendInnerArm: boolean
}

export function GroomCharacter({ appearance, metrics, uid, extendInnerArm }: GroomCharacterProps) {
  const { shoulderW, cheekRx } = metrics
  const GroomHair = getGroomHairStyle(appearance.hairStyle)
  const GroomBody = getGroomBodyStyle(appearance.body)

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
      <GroomHair {...hairProps} />
      <CharacterFace
        gender="male"
        hairColor={appearance.hairColor}
        skinShade={appearance.skinShade}
        showLashes
        skinColor={appearance.skinColor}
        cheekRx={cheekRx}
      />
      <GroomBody appearance={appearance} shoulderW={shoulderW} />
    </g>
  )
}
