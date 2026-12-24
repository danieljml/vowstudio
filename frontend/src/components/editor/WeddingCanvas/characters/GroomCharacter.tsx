import { GroomBeard } from './groom/GroomBeard'
import { GroomSuit } from './groom/GroomSuit'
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

      <ellipse cx={-cheekRx - 2} cy="-98" rx="6" ry="9" fill={appearance.skinColor} />
      <ellipse cx={cheekRx + 2} cy="-98" rx="6" ry="9" fill={appearance.skinColor} />
      <rect x="-11" y="-68" width="22" height="24" rx="7" fill={appearance.skinColor} />

      <GroomSuit appearance={appearance} shoulderW={shoulderW} extendInnerArm={extendInnerArm} />

      <path
        d={`M${-cheekRx} -112 C${-cheekRx} -132, -14 -138, 0 -138 C14 -138, ${cheekRx} -132, ${cheekRx} -112 L${cheekRx - 2} -86 C${cheekRx - 2} -66, 12 -60, 0 -60 C-12 -60, ${-cheekRx + 2} -66, ${-cheekRx + 2} -86 Z`}
        fill={appearance.skinColor}
      />

      <GroomBeard
        beard={appearance.beard}
        hair={appearance.hairColor}
        skin={appearance.skinColor}
        cheekRx={cheekRx}
      />

      <CharacterFace hairColor={appearance.hairColor} skinShade={appearance.skinShade} />

      <Hair.Front {...hairProps} />
    </g>
  )
}
