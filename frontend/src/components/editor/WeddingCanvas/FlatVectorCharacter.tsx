import { useId } from 'react'
import type { BrideCharacter as BrideData, GroomCharacter as GroomData } from '../../../types/character'
import { BrideCharacter } from './characters/BrideCharacter'
import { GroomCharacter } from './characters/GroomCharacter'
import { getCharacterMetrics } from './characters/geometry'
import { resolveBrideProps, resolveGroomProps } from './characters/resolveCharacter'
import type { FlatVectorCharacterProps } from './characters/types'

export type { FlatVectorCharacterProps } from './characters/types'

const PORTRAIT_VIEW_BOX = '-62 -168 124 148'
const CHARACTER_VIEW_BOX = '-62 -180 124 180'
const BASE_HEIGHT_CM = 170
const GLOBAL_SCALE = 1.55
const GROOM_SCALE_FIX = 1.94 // <-- Ajusta solo este número (1.2, 1.25, 1.3...) hasta igualarlo con la novia
export default function FlatVectorCharacter({
  character,
  gender = 'female',
  portraitOnly = false,
  className = '',
  poseClass = '',
  extendInnerArm = false,
  ...overrides
}: FlatVectorCharacterProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shouldExtendInnerArm = !portraitOnly && extendInnerArm

  const resolveArtwork = () => {
    if (gender === 'male') {
      const appearance = resolveGroomProps(overrides, character as GroomData | undefined)
      return {
        heightCm: appearance.heightCm,
        artwork: (
          <GroomCharacter
            appearance={appearance}
            metrics={getCharacterMetrics(appearance.build)}
            uid={uid}
            extendInnerArm={shouldExtendInnerArm}
          />
        ),
      }
    }

    const appearance = resolveBrideProps(overrides, character as BrideData | undefined)
    return {
      heightCm: appearance.heightCm,
      artwork: (
        <BrideCharacter
          appearance={appearance}
          metrics={getCharacterMetrics(appearance.build)}
          uid={uid}
          extendInnerArm={shouldExtendInnerArm}
        />
      ),
    }
  }

  const { heightCm, artwork } = resolveArtwork()

  if (portraitOnly) {
    return (
      <svg
        viewBox={PORTRAIT_VIEW_BOX}
        preserveAspectRatio="xMidYMid meet"
        className={className || undefined}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width="124"
        height="148"
      >
        <g id={`portrait-${uid}`}>{artwork}</g>
      </svg>
    )
  }

  // Escala proporcional según heightCm + escala global, manteniendo los pies en y = 0
  const genderScale = gender === 'male' ? GROOM_SCALE_FIX : 1
  const scale = (heightCm / BASE_HEIGHT_CM) * GLOBAL_SCALE * genderScale
  const boxW = 124 * scale
  const boxH = 180 * scale

  return (
    <svg
      id={`char-${uid}`}
      className={poseClass || undefined}
      viewBox={CHARACTER_VIEW_BOX}
      x={-boxW / 2}
      y={-boxH}
      width={boxW}
      height={boxH}
      preserveAspectRatio="xMidYMax meet"
      overflow="visible"
    >
      {artwork}
    </svg>
  )
}
