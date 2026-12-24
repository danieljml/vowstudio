import { DEFAULT_HAIR_HIGHLIGHT, type HairStyleDef } from '../../types'

export const CurlyHair: HairStyleDef = {
  Back: ({ hair, cheekRx }) => (
    <g fill={hair}>
      <path
        d={`M${-cheekRx - 2} -102 C${-cheekRx - 8} -116, ${-cheekRx - 6} -138, -16 -146 C-4 -154, 4 -154, 16 -146 C${cheekRx + 6} -138, ${cheekRx + 8} -116, ${cheekRx + 2} -102 Z`}
      />
      <circle cx={-cheekRx - 1} cy="-120" r="8" />
      <circle cx={-cheekRx + 2} cy="-135" r="9" />
      <circle cx="-13" cy="-145" r="10.5" />
      <circle cx="0" cy="-148" r="11" />
      <circle cx="13" cy="-145" r="10.5" />
      <circle cx={cheekRx - 2} cy="-135" r="9" />
      <circle cx={cheekRx + 1} cy="-120" r="8" />
    </g>
  ),

  Front: ({ hair, hairHighlight = DEFAULT_HAIR_HIGHLIGHT, skinShade, cheekRx }) => (
    <g>
      {/* Sombra sobre la frente */}
      <path
        d={`M${-cheekRx + 3} -118 Q-18 -124 -10 -122 Q0 -125 10 -122 Q18 -124 ${cheekRx - 3} -118`}
        stroke={skinShade}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.32"
      />
      {/* Patillas + racimos de rizos */}
      <g fill={hair}>
        <path d={`M${-cheekRx - 0.5} -101 L${-cheekRx - 2} -116 L${-cheekRx + 3} -118 L${-cheekRx + 2.5} -101 Z`} />
        <path d={`M${cheekRx + 0.5} -101 L${cheekRx + 2} -116 L${cheekRx - 3} -118 L${cheekRx - 2.5} -101 Z`} />
        <circle cx={-cheekRx + 3} cy="-123" r="9.5" />
        <circle cx="-13" cy="-129" r="9" />
        <circle cx="0" cy="-131" r="10" />
        <circle cx="13" cy="-129" r="9.2" />
        <circle cx={cheekRx - 3} cy="-123" r="9.5" />
        <circle cx="-21" cy="-136" r="10" />
        <circle cx="-7" cy="-140" r="11" />
        <circle cx="8" cy="-140" r="11" />
        <circle cx="21" cy="-136" r="10" />
        <circle cx="0" cy="-146" r="10.5" />
      </g>
      {/* Separación entre rizos (sombras) */}
      <g stroke="#000000" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.18">
        <path d="M-18 -126 C-15 -121, -8 -121, -6 -127" />
        <path d="M-4 -129 C0 -122, 7 -122, 9 -128" />
        <path d="M11 -127 C15 -121, 21 -122, 23 -127" />
        <path d="M-24 -134 C-20 -129, -14 -130, -12 -136" />
        <path d="M-10 -138 C-5 -131, 3 -131, 5 -137" />
        <path d="M7 -137 C12 -131, 18 -131, 21 -137" />
        <path d="M-5 -144 C-1 -139, 5 -139, 7 -144" />
      </g>
      {/* Brillos en curva sobre cada rizo */}
      <g stroke={hairHighlight} strokeLinecap="round" fill="none">
        <path d="M-5 -150 C-1 -153, 5 -152, 7 -147" strokeWidth="1.8" opacity="0.75" />
        <path d="M-25 -140 C-22 -144, -15 -143, -14 -138" strokeWidth="1.7" opacity="0.65" />
        <path d="M14 -141 C18 -144, 24 -143, 25 -137" strokeWidth="1.7" opacity="0.65" />
        <path d="M-12 -143 C-7 -146, -2 -144, -2 -139" strokeWidth="1.6" opacity="0.6" />
        <path d="M-5 -134 C0 -137, 5 -136, 6 -131" strokeWidth="1.5" opacity="0.55" />
        <path d="M10 -132 C14 -135, 18 -134, 19 -130" strokeWidth="1.4" opacity="0.5" />
        <path d="M-18 -131 C-14 -134, -10 -133, -9 -129" strokeWidth="1.4" opacity="0.5" />
      </g>
    </g>
  ),
}