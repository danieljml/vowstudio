import type { ResolvedGroomAppearance } from '../types'

interface GroomSuitProps {
  appearance: ResolvedGroomAppearance
  shoulderW: number
  extendInnerArm: boolean
}

const SHIRT_BUTTON_Y = [-24, -10, 4, 18]

export function GroomSuit({ appearance, shoulderW, extendInnerArm }: GroomSuitProps) {
  const {
    skinColor,
    suitColor,
    suitLapelColor,
    shirtColor,
    shirtSeamColor,
    buttonColor,
    shoeColor,
    tieType,
    tieColor,
    pocketSquareColor,
  } = appearance

  return (
    <g>
      <rect x="-22" y="68" width="19" height="76" rx="7" fill={suitColor} />
      <rect x="3" y="68" width="19" height="76" rx="7" fill={suitColor} />
      <path d="M-28 144 C-28 138, -14 136, -2 140 L-2 152 L-28 152 Z" fill={shoeColor} />
      <path d="M28 144 C28 138, 14 136, 2 140 L2 152 L28 152 Z" fill={shoeColor} />

      {extendInnerArm ? (
        <g>
          <path d={`M${-shoulderW + 4} -36 L-50 22`} stroke={suitColor} strokeWidth="18" strokeLinecap="round" />
          <circle cx="-50" cy="24" r="7" fill={skinColor} />
        </g>
      ) : (
        <g>
          <rect x={-shoulderW - 12} y="-42" width="18" height="84" rx="9" fill={suitColor} />
          <rect x={-shoulderW - 10} y="36" width="14" height="6" rx="3" fill={shirtColor} />
          <circle cx={-shoulderW - 3} cy="48" r="7" fill={skinColor} />
        </g>
      )}

      <g>
        <rect x={shoulderW - 6} y="-42" width="18" height="84" rx="9" fill={suitColor} />
        <rect x={shoulderW - 4} y="36" width="14" height="6" rx="3" fill={shirtColor} />
        <circle cx={shoulderW + 3} cy="48" r="7" fill={skinColor} />
      </g>

      <path d={`M${-shoulderW} -46 L${shoulderW} -46 L${shoulderW - 5} 74 L${-shoulderW + 5} 74 Z`} fill={suitColor} />
      <rect x={-shoulderW + 4} y="-48" width={shoulderW * 2 - 8} height="16" rx="8" fill={suitColor} />
      <path d="M-16 -46 L16 -46 L11 32 L-11 32 Z" fill={shirtColor} />
      <line x1="-6" y1="-34" x2="-6" y2="28" stroke={shirtSeamColor} strokeWidth="1.4" />
      <line x1="6" y1="-34" x2="6" y2="28" stroke={shirtSeamColor} strokeWidth="1.4" />

      {SHIRT_BUTTON_Y.map(by => (
        <circle key={by} cx="0" cy={by} r="2.2" fill={buttonColor} />
      ))}

      <path d="M-16 -46 L-30 -32 L-14 22 L-11 32 Z" fill={suitLapelColor} />
      <path d="M16 -46 L30 -32 L14 22 L11 32 Z" fill={suitLapelColor} />
      <polygon points="16,-14 29,-18 31,-11 18,-8" fill={pocketSquareColor} />

      {tieType === 'bowtie' ? (
        <g transform="translate(0, -40)">
          <polygon points="-12,-5.5 -2,-1 -2,1 -12,5.5" fill={tieColor} />
          <polygon points="12,-5.5 2,-1 2,1 12,5.5" fill={tieColor} />
          <rect x="-3.2" y="-3.2" width="6.4" height="6.4" rx="2" fill={tieColor} />
        </g>
      ) : (
        <g transform="translate(0, -43)">
          <polygon points="-4,0 4,0 3,6 -3,6" fill={tieColor} />
          <polygon points="-3,6 3,6 4.5,48 0,56 -4.5,48" fill={tieColor} />
        </g>
      )}
    </g>
  )
}