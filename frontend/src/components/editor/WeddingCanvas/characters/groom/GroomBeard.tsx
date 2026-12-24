import type { GroomCharacter } from '../../../../../types/character'

interface GroomBeardProps {
  beard: GroomCharacter['beard']
  hair: string
  skin: string
  cheekRx: number
}

export function GroomBeard({ beard, hair, skin, cheekRx }: GroomBeardProps) {
  switch (beard) {
    case 'stubble':
      return (
        <g>
          <path
            d={`M${-cheekRx + 0.5} -104 L${-cheekRx + 2} -86 C${-cheekRx + 2} -66, -12 -60, 0 -60 C12 -60, ${cheekRx - 2} -66, ${cheekRx - 2} -86 L${cheekRx - 0.5} -104 L${cheekRx - 4} -102 C${cheekRx - 5} -88, 16 -83, 9 -84 Q4 -86 0 -84 Q-4 -86 -9 -84 C-16 -83, ${-cheekRx + 5} -88, ${-cheekRx + 4} -102 Z`}
            fill={hair}
            opacity="0.26"
          />
          <ellipse cx="0" cy="-76.5" rx="10.5" ry="4.8" fill={skin} />
        </g>
      )

    case 'mustache':
      return (
        <path
          d="M0 -86.5 C4 -89.5, 11 -87.5, 15 -81 C10 -82.5, 4 -80.5, 0 -83 C-4 -80.5, -10 -82.5, -15 -81 C-11 -87.5, -4 -89.5, 0 -86.5 Z"
          fill={hair}
        />
      )

    case 'full':
      return (
        <g>
          <path
            d={`M${-cheekRx + 0.5} -104 L${-cheekRx + 1} -86 C${-cheekRx + 1} -66, -14 -56, 0 -56 C14 -56, ${cheekRx - 1} -66, ${cheekRx - 1} -86 L${cheekRx - 0.5} -104 L${cheekRx - 4} -102 C${cheekRx - 5} -88, 16 -83, 9 -84 Q4 -86 0 -84 Q-4 -86 -9 -84 C-16 -83, ${-cheekRx + 5} -88, ${-cheekRx + 4} -102 Z`}
            fill={hair}
          />
          <ellipse cx="0" cy="-76.5" rx="10.5" ry="5" fill={skin} />
        </g>
      )

    default:
      return null
  }
}
