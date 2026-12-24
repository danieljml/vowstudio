import { useId } from 'react'
import type { BrideCharacter as BrideData, GroomCharacter as GroomData } from '../../../types/character'
import { BrideCharacter } from './characters/BrideCharacter'
import { GroomCharacter } from './characters/GroomCharacter'
import { getCharacterMetrics, getGroundedScaleTransform } from './characters/geometry'
import { resolveBrideProps, resolveGroomProps } from './characters/resolveCharacter'
import type { FlatVectorCharacterProps } from './characters/types'

export type { FlatVectorCharacterProps } from './characters/types'

export default function FlatVectorCharacter({
  character,
  gender = 'female',
  portraitOnly = false,
  className = '',
  poseClass = '',
  extendInnerArm = false,
  ...overrides
}: FlatVectorCharacterProps) {
  const uid = useId().replace(/:/g, '')

  const isMale = gender === 'male'
  const groom = isMale ? resolveGroomProps(overrides, character as GroomData | undefined) : null
  const bride = !isMale ? resolveBrideProps(overrides, character as BrideData | undefined) : null

  const activeBuild = groom?.build ?? bride!.build
  const activeHeightCm = groom?.heightCm ?? bride!.heightCm
  const metrics = getCharacterMetrics(activeBuild)
  const heightTransform = portraitOnly ? undefined : getGroundedScaleTransform(activeHeightCm)

  const artwork = groom ? (
    <GroomCharacter
      appearance={groom}
      metrics={metrics}
      uid={uid}
      extendInnerArm={portraitOnly ? false : extendInnerArm}
    />
  ) : (
    <BrideCharacter
      appearance={bride!}
      metrics={metrics}
      uid={uid}
      extendInnerArm={portraitOnly ? false : extendInnerArm}
    />
  )

  if (portraitOnly) {
    return (
      <svg viewBox="-62 -168 124 148" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id={`portrait-${uid}`}>{artwork}</g>
      </svg>
    )
  }

  return (
    <g className={poseClass} id={`char-${uid}`}>
      <g transform={heightTransform}>{artwork}</g>
    </g>
  )
}
