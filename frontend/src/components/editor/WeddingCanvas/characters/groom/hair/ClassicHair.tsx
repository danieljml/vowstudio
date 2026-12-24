import { DEFAULT_HAIR_HIGHLIGHT, type HairStyleDef } from '../../types'

export const ClassicHair: HairStyleDef = {
  Back: ({ hair, cheekRx }) => (
    <path
      d={`M${-cheekRx - 2} -104 C${-cheekRx - 4} -132, -20 -148, 0 -150 C20 -148, ${cheekRx + 4} -132, ${cheekRx + 2} -104 Z`}
      fill={hair}
    />
  ),

  Front: ({ hair, hairHighlight = DEFAULT_HAIR_HIGHLIGHT, skinShade, cheekRx }) => (
    <g>
      <path
        d={`M${-cheekRx + 3} -118 Q-17 -124 -14 -127 Q-4 -123 12 -126 Q22 -126 ${cheekRx - 4} -118`}
        stroke={skinShade}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />
      <path
        d={`M${-cheekRx - 0.5} -101 L${-cheekRx - 1.5} -114 C${-cheekRx - 3} -132, -22 -147, -14 -149 C-6 -154, 14 -154, 24 -144 C${cheekRx + 4} -134, ${cheekRx + 3.5} -120, ${cheekRx + 0.5} -101 L${cheekRx - 2.5} -101 C${cheekRx - 2.5} -112, ${cheekRx - 3} -120, ${cheekRx - 5} -121 Q12 -128 -4 -126 Q-12 -124 -15 -129 C-19 -124, ${-cheekRx + 3} -116, ${-cheekRx + 2.5} -101 Z`}
        fill={hair}
      />
      {/* Raya lateral y surcos de mechones */}
      <g stroke="#000000" strokeLinecap="round" fill="none">
        <path d="M-15 -129 C-16 -136, -12 -144, -8 -149" strokeWidth="2.2" opacity="0.22" />
        <path d="M-6 -128 C-2 -136, 8 -142, 21 -140" strokeWidth="1.6" opacity="0.16" />
        <path d={`M8 -127 C14 -133, 21 -134, ${cheekRx - 1} -128`} strokeWidth="1.5" opacity="0.16" />
        <path
          d={`M-18 -131 C-21 -133, ${-cheekRx + 3} -129, ${-cheekRx + 1} -120`}
          strokeWidth="1.4"
          opacity="0.14"
        />
      </g>
      {/* Brillos siguiendo el barrido */}
      <g stroke={hairHighlight} strokeLinecap="round" fill="none">
        <path d="M-10 -138 C-1 -146, 12 -147, 22 -141" strokeWidth="2.6" opacity="0.8" />
        <path d="M-6 -131 C3 -137, 15 -138, 25 -132" strokeWidth="1.6" opacity="0.55" />
        <path
          d={`M${-cheekRx + 6} -132 C${-cheekRx + 3} -128, ${-cheekRx + 2} -122, ${-cheekRx + 2} -116`}
          strokeWidth="1.4"
          opacity="0.45"
        />
      </g>
    </g>
  ),
}