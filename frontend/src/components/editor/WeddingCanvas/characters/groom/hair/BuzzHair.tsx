import { DEFAULT_HAIR_HIGHLIGHT, type HairStyleDef } from '../../types'

export const BuzzHair: HairStyleDef = {
  Back: ({ hair, cheekRx }) => (
    <path
      d={`M${-cheekRx} -112 C${-cheekRx} -132, -14 -141, 0 -141 C14 -141, ${cheekRx} -132, ${cheekRx} -112 Z`}
      fill={hair}
    />
  ),

  Front: ({ hair, hairHighlight = DEFAULT_HAIR_HIGHLIGHT, cheekRx, uid, beard }) => {
    const hasBeard = beard === 'stubble' || beard === 'full'
    const isStubble = beard === 'stubble'
    const gradId = `buzz-fade-${uid}`
    const outerY = hasBeard ? -104 : -101
    const outerX = hasBeard ? cheekRx - 0.5 : cheekRx - 0.85

    const hairPath = hasBeard
      ? `M${-outerX} ${outerY} L${-cheekRx} -112 C${-cheekRx} -132, -14 -142, 0 -142 C14 -142, ${cheekRx} -132, ${cheekRx} -112 L${outerX} ${outerY} L${cheekRx - 4} -102 C${cheekRx - 3.4} -105.5, ${cheekRx - 2.9} -109, ${cheekRx - 2.5} -112 C${cheekRx - 2.9} -121, ${cheekRx - 4.5} -124, 17 -126 Q0 -128 -17 -126 C${-cheekRx + 4.5} -124, ${-cheekRx + 2.9} -121, ${-cheekRx + 2.5} -112 C${-cheekRx + 2.9} -109, ${-cheekRx + 3.4} -105.5, ${-cheekRx + 4} -102 Z`
      : `M${-outerX} ${outerY} L${-cheekRx} -112 C${-cheekRx} -132, -14 -142, 0 -142 C14 -142, ${cheekRx} -132, ${cheekRx} -112 L${outerX} ${outerY} L${cheekRx - 2.3} -103 C${cheekRx - 2.6} -106, ${cheekRx - 2.6} -109, ${cheekRx - 2.5} -112 C${cheekRx - 2.9} -121, ${cheekRx - 4.5} -124, 17 -126 Q0 -128 -17 -126 C${-cheekRx + 4.5} -124, ${-cheekRx + 2.9} -121, ${-cheekRx + 2.5} -112 C${-cheekRx + 2.6} -109, ${-cheekRx + 2.6} -106, ${-cheekRx + 2.3} -103 Z`

    return (
      <g>
        {beard !== 'full' && (
          <defs>
            <linearGradient
              id={gradId}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="-114"
              x2="0"
              y2={isStubble ? '-102' : '-101'}
            >
              <stop offset="0%" stopColor={hair} stopOpacity="1" />
              <stop offset="55%" stopColor={hair} stopOpacity={isStubble ? '0.52' : '0.45'} />
              {isStubble && <stop offset="85%" stopColor={hair} stopOpacity="0.27" />}
              <stop offset="100%" stopColor={hair} stopOpacity={isStubble ? '0.26' : '0'} />
            </linearGradient>
          </defs>
        )}

        <path d={hairPath} fill={beard === 'full' ? hair : `url(#${gradId})`} />

        {/* Microtextura del corte rapado */}
        <g stroke={hairHighlight} strokeWidth="1.2" strokeLinecap="round" opacity="0.42">
          <path d="M-12 -134 l1 -2" />
          <path d="M-5 -137 l0 -2.2" />
          <path d="M3 -138 l-0.5 -2" />
          <path d="M10 -135 l-1 -2" />
          <path d="M-18 -129 l1.5 -1.5" />
          <path d="M-9 -131 l0.5 -2" />
          <path d="M0 -132 l0 -2" />
          <path d="M8 -131 l-0.5 -2" />
          <path d="M17 -129 l-1.5 -1.5" />
        </g>
        <g fill="#000000" opacity="0.14">
          <circle cx="-14" cy="-131" r="0.8" />
          <circle cx="-4" cy="-134" r="0.8" />
          <circle cx="5" cy="-134" r="0.8" />
          <circle cx="13" cy="-132" r="0.8" />
          <circle cx="-1" cy="-129" r="0.7" />
          <circle cx={-cheekRx + 7} cy="-127" r="0.7" />
          <circle cx={cheekRx - 7} cy="-127" r="0.7" />
        </g>
      </g>
    )
  },
}