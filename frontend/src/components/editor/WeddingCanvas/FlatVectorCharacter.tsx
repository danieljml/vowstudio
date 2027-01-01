import { useId } from 'react'
import type { BrideCharacter as BrideData, GroomCharacter as GroomData } from '../../../types/character'
import { BrideCharacter } from './characters/BrideCharacter'
import { GroomCharacter } from './characters/GroomCharacter'
import { getCharacterMetrics } from './characters/geometry'
import { resolveBrideProps, resolveGroomProps } from './characters/resolveCharacter'
import type { FlatVectorCharacterProps } from './characters/types'

export type { FlatVectorCharacterProps } from './characters/types'

/**
 * Configuración global del lienzo y ajustes finos por personaje.
 * Modifica solo estos valores para alinear a la pareja en la escena.
 */
const CANVAS = {
  size: 500, // Base del SVG en píxeles (500x500)
  baseHeightCm: 170, // Altura de referencia para el escalado proporcional
  globalScale: 0.55, // Escala general en la escena (sube/baja ambos personajes a la vez)
  portraitSize: {
    width: 124,
    height: 148,
  },
} as const

const CHARACTER_CONFIG = {
  female: {
    viewBox: '-62 -180 124 180',
    portraitViewBox: '-62 -168 124 148',
    scaleFix: 1.0, // Multiplica la escala solo de la novia
    yOffset: 0, // Negativo = sube | Positivo = baja
  },
  male: {
    viewBox: '0 0 132.292 132.292',
    portraitViewBox: '0 0 132.292 132.292',
    scaleFix: 1.15, // Multiplica la escala solo del novio
    yOffset: -36, // Negativo = sube | Positivo = baja
  },
} as const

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
  const isMale = gender === 'male'
  const config = CHARACTER_CONFIG[isMale ? 'male' : 'female']
  const shouldExtendInnerArm = !portraitOnly && extendInnerArm

  const { heightCm, artwork } = isMale
    ? (() => {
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
      })()
    : (() => {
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
      })()

  // Modo miniatura / retrato (Base rápida)
  if (portraitOnly) {
    return (
      <svg
        viewBox={config.portraitViewBox}
        preserveAspectRatio="xMidYMid meet"
        className={className || undefined}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width={CANVAS.portraitSize.width}
        height={CANVAS.portraitSize.height}
      >
        <g id={`portrait-${uid}`}>{artwork}</g>
      </svg>
    )
  }

  // Modo escena completa
  const scale = (heightCm / CANVAS.baseHeightCm) * CANVAS.globalScale * config.scaleFix
  const boxSize = CANVAS.size * scale

  return (
    <svg
      id={`char-${uid}`}
      className={poseClass || undefined}
      viewBox={config.viewBox}
      x={-boxSize / 2}
      y={-boxSize + config.yOffset}
      width={boxSize}
      height={boxSize}
      preserveAspectRatio="xMidYMax meet"
      overflow="visible"
    >
      {artwork}
    </svg>
  )
}
