import { getGroomBodyStyle } from './groom/body'
import { getGroomHairStyle } from './groom/hair'
import type { CharacterMetrics, ResolvedGroomAppearance } from './types'

interface GroomCharacterProps {
  appearance: ResolvedGroomAppearance
  metrics: CharacterMetrics
  uid: string
  extendInnerArm: boolean
}

export function GroomCharacter({ appearance, metrics, uid, extendInnerArm }: GroomCharacterProps) {
  const { shoulderw, cheekRx } = metrics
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
      <GroomBody appearance={appearance} shoulderw={shoulderw} />
    </g>
  )
}
