interface CharacterFaceProps {
  hairColor: string
  skinShade: string
  showLashes?: boolean
}

export function CharacterFace({ hairColor, skinShade, showLashes = false }: CharacterFaceProps) {
  return (
    <g>
      <g stroke={hairColor} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.9">
        <path d="M-15.5 -108.5 Q-10.5 -111.5 -5.5 -109" />
        <path d="M5.5 -109 Q10.5 -111.5 15.5 -108.5" />
      </g>

      <g>
        {showLashes && (
          <g stroke="#1e2430" strokeWidth="1.4" strokeLinecap="round">
            <path d="M-13 -100.5 L-15.2 -102.2" />
            <path d="M13 -100.5 L15.2 -102.2" />
          </g>
        )}
        <ellipse cx="-10.5" cy="-97.5" rx="2.7" ry="3.1" fill="#1e2430" />
        <ellipse cx="10.5" cy="-97.5" rx="2.7" ry="3.1" fill="#1e2430" />
        <circle cx="-9.6" cy="-98.8" r="0.95" fill="#ffffff" />
        <circle cx="11.4" cy="-98.8" r="0.95" fill="#ffffff" />
      </g>

      <ellipse cx="-16" cy="-88.5" rx="4.5" ry="2.4" fill="#f08080" opacity="0.22" />
      <ellipse cx="16" cy="-88.5" rx="4.5" ry="2.4" fill="#f08080" opacity="0.22" />

      <path
        d="M-0.5 -93 Q2.2 -89 -1 -87.5"
        stroke={skinShade}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M-6 -77.5 Q0 -72 6 -77.5"
        stroke={showLashes ? '#c05a65' : '#8c4a43'}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  )
}
