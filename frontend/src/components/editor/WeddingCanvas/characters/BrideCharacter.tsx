import { shiftHexLightness } from './colorUtils'
import { CharacterFace } from './shared/CharacterFace'
import type { CharacterMetrics, ResolvedBrideAppearance } from './types'

interface BrideCharacterProps {
  appearance: ResolvedBrideAppearance
  metrics: CharacterMetrics
  uid: string
  extendInnerArm: boolean
}

function normalizeBrideHair(style: string): 'straight' | 'wavy' | 'updo' | 'braid' {
  if (style === 'bun' || style === 'updo' || style === 'recogido') return 'updo'
  if (style === 'braid' || style === 'trenza') return 'braid'
  if (style === 'wavy' || style === 'ondulado') return 'wavy'
  return 'straight'
}

export function BrideCharacter({ appearance, metrics, extendInnerArm }: BrideCharacterProps) {
  const { shoulderW, cheekRx, skirtW } = metrics
  const waistW = Math.round(shoulderW * 0.56)
  const shoulderHalf = Math.round(shoulderW * 0.82)
  const hairVariant = normalizeBrideHair(appearance.hairStyle)

  const foldColor = shiftHexLightness(appearance.dressColor, -0.1)
  const beltColor = shiftHexLightness(appearance.dressColor, -0.15)
  const dressStyle = appearance.dressStyle

  const dressPath = (() => {
    if (dressStyle === 'mermaid') {
      const hipW = Math.round(waistW * 1.2)
      const kneeW = Math.round(waistW * 0.9)
      const flareW = Math.round(skirtW * 1.18)
      return `M${-shoulderHalf + 4} -44 L${-waistW} -44 Q0 -30 ${waistW} -44 L${shoulderHalf - 4} -44 L${waistW} 4 C${hipW} 32, ${hipW} 60, ${kneeW} 96 C${kneeW + 4} 118, ${flareW} 134, ${flareW} 146 Q0 153 ${-flareW} 146 C${-flareW} 134, ${-kneeW - 4} 118, ${-kneeW} 96 C${-hipW} 60, ${-hipW} 32, ${-waistW} 4 Z`
    }
    if (dressStyle === 'princess') {
      const ballW = Math.round(skirtW * 1.38)
      return `M${-shoulderHalf + 4} -44 L${-waistW} -44 Q0 -30 ${waistW} -44 L${shoulderHalf - 4} -44 L${waistW} 2 C${ballW * 0.85} 18, ${ballW * 1.04} 78, ${ballW} 142 Q0 154 ${-ballW} 142 C${-ballW * 1.04} 78, ${-ballW * 0.85} 18, ${-waistW} 2 Z`
    }
    return `M${-shoulderHalf + 4} -44 L${-waistW} -44 Q0 -30 ${waistW} -44 L${shoulderHalf - 4} -44 L${waistW} 4 L${skirtW} 145 Q0 152 ${-skirtW} 145 L${-waistW} 4 Z`
  })()

  return (
    <g>
      {/* Velo */}
      <path
        d={`M${-cheekRx - 4} -118 C${-cheekRx - 14} -55, ${-skirtW * 0.9} 18, ${-skirtW * 0.95} 96 L${skirtW * 0.95} 96 C${skirtW * 0.9} 18, ${cheekRx + 14} -55, ${cheekRx + 4} -118 Z`}
        fill={appearance.veilColor}
        opacity="0.45"
      />

      {/* Cabello trasero */}
      {hairVariant === 'updo' && (
        <g fill={appearance.hairColor}>
          <circle cx="0" cy="-150" r="14" />
          <path d={`M${-cheekRx - 2} -104 C${-cheekRx - 4} -132, -20 -146, 0 -146 C20 -146, ${cheekRx + 4} -132, ${cheekRx + 2} -104 Z`} />
        </g>
      )}

      {hairVariant === 'straight' && (
        <path
          d={`M${-cheekRx - 5} -108 C${-cheekRx - 8} -136, -18 -149, 0 -149 C18 -149, ${cheekRx + 8} -136, ${cheekRx + 5} -108 L${cheekRx + 10} -22 C${cheekRx + 4} -10, ${cheekRx - 6} -12, ${cheekRx - 8} -24 L${-cheekRx + 8} -24 C${-cheekRx + 6} -12, ${-cheekRx - 4} -10, ${-cheekRx - 10} -22 Z`}
          fill={appearance.hairColor}
        />
      )}

      {hairVariant === 'wavy' && (
        <path
          d={`M${-cheekRx - 7} -108 C${-cheekRx - 11} -138, -18 -150, 0 -150 C18 -150, ${cheekRx + 11} -138, ${cheekRx + 7} -108 C${cheekRx + 15} -92, ${cheekRx + 6} -76, ${cheekRx + 14} -56 C${cheekRx + 19} -40, ${cheekRx + 10} -24, ${cheekRx + 6} -12 L${-cheekRx - 6} -12 C${-cheekRx - 10} -24, ${-cheekRx - 19} -40, ${-cheekRx - 14} -56 C${-cheekRx - 6} -76, ${-cheekRx - 15} -92, ${-cheekRx - 7} -108 Z`}
          fill={appearance.hairColor}
        />
      )}

      {hairVariant === 'braid' && (
        <g fill={appearance.hairColor}>
          <path d={`M${-cheekRx - 3} -106 C${-cheekRx - 5} -134, -18 -148, 0 -148 C18 -148, ${cheekRx + 5} -134, ${cheekRx + 3} -106 Z`} />
          <ellipse cx={-cheekRx - 5} cy="-72" rx="8.5" ry="9" />
          <ellipse cx={-cheekRx - 7} cy="-57" rx="8" ry="8.5" />
          <ellipse cx={-cheekRx - 6} cy="-43" rx="7.2" ry="7.8" />
          <ellipse cx={-cheekRx - 4} cy="-30" rx="6" ry="6.5" />
          <rect x={-cheekRx - 9} y="-27" width="10" height="3.2" rx="1.6" fill="#e11d58" />
          <path d={`M${-cheekRx - 7} -24 L${-cheekRx - 1} -24 L${-cheekRx - 4} -14 Z`} />
        </g>
      )}

      {/* Orejas y cuello */}
      <ellipse cx={-cheekRx - 2} cy="-98" rx="5.5" ry="8.5" fill={appearance.skinColor} />
      <ellipse cx={cheekRx + 2} cy="-98" rx="5.5" ry="8.5" fill={appearance.skinColor} />
      <rect x="-9.5" y="-68" width="19" height="26" rx="6" fill={appearance.skinColor} />

      {/* Zapatos */}
      <path d="M-20 144 C-20 139, -10 138, -2 142 L-2 152 L-20 152 Z" fill={appearance.shoeColor} />
      <path d="M20 144 C20 139, 10 138, 2 142 L2 152 L20 152 Z" fill={appearance.shoeColor} />

      {/* Brazos */}
      <g>
        <path d={`M${-shoulderHalf + 2} -34 L${-shoulderHalf - 8} 28`} stroke={appearance.skinColor} strokeWidth="13" strokeLinecap="round" />
        <circle cx={-shoulderHalf - 8} cy="30" r="6" fill={appearance.skinColor} />
      </g>
      {extendInnerArm ? (
        <g>
          <path d={`M${shoulderHalf - 2} -34 L50 22`} stroke={appearance.skinColor} strokeWidth="13" strokeLinecap="round" />
          <circle cx="50" cy="24" r="6" fill={appearance.skinColor} />
        </g>
      ) : (
        <g>
          <path d={`M${shoulderHalf - 2} -34 L${shoulderHalf + 8} 28`} stroke={appearance.skinColor} strokeWidth="13" strokeLinecap="round" />
          <circle cx={shoulderHalf + 8} cy="30" r="6" fill={appearance.skinColor} />
        </g>
      )}

      {/* Vestido */}
      <path d={dressPath} fill={appearance.dressColor} />
      {dressStyle === 'princess' ? (
        <path
          d={`M${-waistW * 0.6} 10 C${-waistW * 1.1} 60, ${-skirtW * 0.72} 105, ${-skirtW * 0.85} 144 M0 10 L0 148 M${waistW * 0.6} 10 C${waistW * 1.1} 60, ${skirtW * 0.72} 105, ${skirtW * 0.85} 144`}
          stroke={foldColor}
          strokeWidth="1.6"
          opacity="0.55"
          fill="none"
        />
      ) : dressStyle === 'mermaid' ? (
        <path
          d={`M${-waistW * 0.35} 8 C${-waistW * 0.45} 52, ${-waistW * 0.25} 85, ${-skirtW * 0.55} 144 M${waistW * 0.35} 8 C${waistW * 0.45} 52, ${waistW * 0.25} 85, ${skirtW * 0.55} 144 M0 98 L0 146`}
          stroke={foldColor}
          strokeWidth="1.5"
          opacity="0.55"
          fill="none"
        />
      ) : (
        <path
          d={`M${-waistW * 0.45} 8 L${-skirtW * 0.55} 144 M0 8 L0 146 M${waistW * 0.45} 8 L${skirtW * 0.55} 144`}
          stroke={foldColor}
          strokeWidth="1.5"
          opacity="0.5"
          fill="none"
        />
      )}
      <path d={`M${-waistW} 2 Q0 7 ${waistW} 2`} stroke={beltColor} strokeWidth="2.8" fill="none" />

      {/* Ramo */}
      <g transform="translate(-8, 18)">
        <path d="M-6 8 L6 8 L3 24 L-3 24 Z" fill="#4d7c0f" />
        <circle cx="-11" cy="-2" r="7" fill="#65a30d" />
        <circle cx="11" cy="-2" r="7" fill="#65a30d" />
        <circle cx="0" cy="-6" r="8" fill={appearance.bouquetColor} />
        <circle cx="-8" cy="2" r="6.5" fill="#fb923c" />
        <circle cx="8" cy="2" r="6.5" fill="#facc15" />
        <circle cx="-2" cy="4" r="6" fill={appearance.bouquetColor} />
      </g>

      {/* Cabeza y rostro */}
      <path
        d={`M${-cheekRx} -112 C${-cheekRx} -132, -14 -138, 0 -138 C14 -138, ${cheekRx} -132, ${cheekRx} -112 L${cheekRx - 2} -86 C${cheekRx - 2} -66, 12 -60, 0 -60 C-12 -60, ${-cheekRx + 2} -66, ${-cheekRx + 2} -86 Z`}
        fill={appearance.skinColor}
      />

      <CharacterFace hairColor={appearance.hairColor} skinShade={appearance.skinShade} showLashes />

      {/* Flequillo */}
      <g fill={appearance.hairColor}>
        {hairVariant === 'wavy' ? (
          <path d={`M${-cheekRx - 3} -102 C${-cheekRx - 4} -134, -14 -146, 0 -145 C14 -146, ${cheekRx + 4} -134, ${cheekRx + 3} -102 C${cheekRx - 1} -118, 14 -126, 2 -127 C-10 -122, ${-cheekRx + 4} -116, ${-cheekRx - 3} -102 Z`} />
        ) : hairVariant === 'updo' || hairVariant === 'braid' ? (
          <path d={`M${-cheekRx - 2} -108 C${-cheekRx - 2} -133, -15 -144, 0 -144 C15 -144, ${cheekRx + 2} -133, ${cheekRx + 2} -108 C${cheekRx - 2} -122, 10 -131, 0 -130 C-10 -131, ${-cheekRx + 2} -122, ${-cheekRx - 2} -108 Z`} />
        ) : (
          <path d={`M${-cheekRx - 2} -106 C${-cheekRx - 2} -132, -16 -144, 0 -144 C16 -144, ${cheekRx + 2} -132, ${cheekRx + 2} -106 C${cheekRx - 2} -118, 12 -128, 0 -126 C-12 -128, ${-cheekRx + 2} -118, ${-cheekRx - 2} -106 Z`} />
        )}
      </g>
      <path
        d="M-12 -136 C-3 -142, 8 -142, 16 -134"
        stroke={appearance.hairHighlight}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </g>
  )
}