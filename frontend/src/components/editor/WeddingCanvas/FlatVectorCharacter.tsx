import { useId } from 'react'
import type { BrideCharacter as BrideData, GroomCharacter as GroomData } from '../../../types/character'
import { BrideCharacter } from './characters/BrideCharacter'
import { GroomCharacter } from './characters/GroomCharacter'
import { getCharacterMetrics, getGroundedScaleTransform } from './characters/geometry'
import { resolveBrideProps, resolveGroomProps } from './characters/resolveCharacter'
import type { FlatVectorCharacterProps } from './characters/types'

export type { FlatVectorCharacterProps } from './characters/types'

const PORTRAIT_VIEW_BOX = '-62 -168 124 148'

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
        className={className || undefined}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width="500"
        height="500"
      >
        <g id={`portrait-${uid}`}>{artwork}</g>
      </svg>
    )
  }

  return (
    <g className={poseClass || undefined} id={`char-${uid}`}>
      <g transform={getGroundedScaleTransform(heightCm)}>{artwork}</g>
    </g>
  )
}
