import { useId } from 'react'
import FlatVectorCharacter from './FlatVectorCharacter'
import type { BrideCharacter, GroomCharacter } from '../../../types/character'
import type { AnimationPose, ScenarioId } from '../../../types/scenario'
import type { BrideAppearanceProps, GroomAppearanceProps } from './characters/types'

interface FlatVectorSceneProps {
  scenarioId: ScenarioId
  groom: GroomCharacter
  bride: BrideCharacter
  groomOverrides?: GroomAppearanceProps
  brideOverrides?: BrideAppearanceProps
  pose?: AnimationPose
  showHearts?: boolean
  className?: string
}

export default function FlatVectorScene({
  scenarioId,
  groom,
  bride,
  groomOverrides,
  brideOverrides,
  pose = 'holding_hands',
  showHearts = true,
  className = 'w-full h-full',
}: FlatVectorSceneProps) {
  const uid = useId().replace(/:/g, '')
  const groomBuild = groomOverrides?.build ?? groom.build
  const brideBuild = brideOverrides?.build ?? bride.build
  const wideOffset =
    groomBuild === 'gordito' || groomBuild === 'robusto' || brideBuild === 'gordito' || brideBuild === 'robusto' ? 5 : 0

  let brideX = -56 - wideOffset
  let groomX = 56 + wideOffset
  let brideRot = 0
  let groomRot = 0
  let bridePoseClass = 'vs-breath'
  let groomPoseClass = 'vs-breath'
  let extendInnerArm = false

  if (pose === 'holding_hands') {
    brideX = -48 - wideOffset * 0.5
    groomX = 48 + wideOffset * 0.5
    extendInnerArm = true
  } else if (pose === 'hugging') {
    brideX = -41 - wideOffset * 0.5
    groomX = 41 + wideOffset * 0.5
    brideRot = 3
    groomRot = -3
    bridePoseClass = 'vs-hug-pulse'
    groomPoseClass = 'vs-hug-pulse'
  } else if (pose === 'dancing') {
    brideX = -46 - wideOffset * 0.5
    groomX = 46 + wideOffset * 0.5
    bridePoseClass = 'vs-dance-l'
    groomPoseClass = 'vs-dance-r'
  } else if (pose === 'walking') {
    brideX = -54 - wideOffset * 0.5
    groomX = 54 + wideOffset * 0.5
    bridePoseClass = 'vs-walk'
    groomPoseClass = 'vs-walk'
  }

  return (
    <svg
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Escena vectorial 2D: ${scenarioId}`}
    >
      <defs>
        <radialGradient id={`sunHalo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#fdba74" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`skyBeach-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="55%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        <linearGradient id={`skyView-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="55%" stopColor="#4c1d95" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>

      {scenarioId === 'sunset_hill' && (
        <g>
          <rect width="800" height="450" fill="#f58d27" />
          <path d="M0 100 Q220 68 400 98 T800 94 L800 450 L0 450 Z" fill="#ee7a15" />
          <path d="M0 165 Q240 128 480 172 T800 158 L800 450 L0 450 Z" fill="#e36d0e" />
          <g className="vs-cloud" opacity="0.28" fill="#ffedd5">
            <rect x="76" y="48" width="96" height="16" rx="8" />
            <rect x="102" y="36" width="50" height="16" rx="8" />
          </g>
          <path d="M0 248 Q240 198 520 250 T800 238 L800 450 L0 450 Z" fill="#62ad02" />
          <path d="M0 276 Q220 226 460 280 T800 264 L800 450 L0 450 Z" fill="#72c206" />
          <path d="M170 248 C94 294, 48 345, 0 390 L0 450 L160 450 C138 398, 174 334, 210 252 Z" fill="#bae6fd" />
        </g>
      )}
      {scenarioId === 'beach' && (
        <g>
          <rect width="800" height="450" fill={`url(#skyBeach-${uid})`} />
          <circle cx="400" cy="212" r="140" fill={`url(#sunHalo-${uid})`} />
          <circle cx="400" cy="212" r="64" fill="#fef08a" />
          <rect x="0" y="218" width="800" height="96" fill="#06b6d4" />
          <g className="vs-wave" fill="#e0f2fe" opacity="0.65">
            <rect x="64" y="242" width="110" height="5" rx="2.5" />
            <rect x="610" y="248" width="116" height="5" rx="2.5" />
          </g>
          <path d="M0 302 Q400 282 800 302 L800 450 L0 450 Z" fill="#fde68a" />
          <path d="M40 360 Q68 230 98 118" stroke="#92400e" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M98 118 Q44 86 12 132" stroke="#15803d" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M760 360 Q732 230 702 118" stroke="#92400e" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M702 118 Q756 86 788 132" stroke="#15803d" strokeWidth="14" strokeLinecap="round" fill="none" />
        </g>
      )}
      {scenarioId === 'restaurant' && (
        <g>
          <rect width="800" height="450" fill="#7c2d12" />
          <rect x="0" y="300" width="800" height="150" fill="#451a03" />
          {[76, 564].map(wx => (
            <path
              key={wx}
              d={`M${wx} 296 L${wx} 126 C${wx} 68, ${wx + 160} 68, ${wx + 160} 126 L${wx + 160} 296 Z`}
              fill="#1e293b"
            />
          ))}
          {[156, 644].map(lx => (
            <g key={lx}>
              <line x1={lx} y1="0" x2={lx} y2="74" stroke="#451a03" strokeWidth="4" />
              <path d={`M${lx - 26} 102 Q${lx} 66 ${lx + 26} 102 Z`} fill="#f59e0b" />
              <circle cx={lx} cy="106" r="9" fill="#fef08a" />
            </g>
          ))}
        </g>
      )}
      {scenarioId === 'home' && (
        <g>
          <rect width="800" height="450" fill="#f5f0e6" />
          <rect x="0" y="320" width="800" height="130" fill="#d6ccc2" />
          <ellipse cx="400" cy="402" rx="190" ry="28" fill="#e2e8f0" />
          <rect x="64" y="106" width="128" height="136" rx="12" fill="#bae6fd" stroke="#ffffff" strokeWidth="8" />
          <rect x="92" y="274" width="38" height="46" rx="8" fill="#c2410c" />
          <circle cx="111" cy="252" r="26" fill="#22c55e" />
          <path d="M0 56 Q400 110 800 56" stroke="#94a3b8" strokeWidth="2" fill="none" />
          {[90, 200, 320, 480, 600, 710].map(gx => (
            <circle key={gx} cx={gx} cy="82" r="5" fill="#fde047" className="vs-twinkle" />
          ))}
        </g>
      )}
      {scenarioId === 'viewpoint' && (
        <g>
          <rect width="800" height="450" fill={`url(#skyView-${uid})`} />
          {[68, 160, 260, 540, 640, 732].map((sx, i) => (
            <circle key={sx} cx={sx} cy={52 + (i % 3) * 28} r="2.5" fill="#fef08a" className="vs-twinkle" />
          ))}
          <path d="M0 240 Q200 176 400 232 T800 212 L800 340 L0 340 Z" fill="#3730a3" />
          <rect x="0" y="330" width="800" height="120" fill="#334155" />
          <rect x="0" y="318" width="800" height="14" rx="4" fill="#64748b" />
          {[116, 684].map(fx => (
            <g key={fx}>
              <rect x={fx - 4} y="196" width="8" height="130" fill="#1e293b" />
              <rect x={fx - 14} y="170" width="28" height="30" rx="6" fill="#fef08a" className="vs-twinkle" />
            </g>
          ))}
        </g>
      )}
      {scenarioId === 'garden' && (
        <g>
          <rect width="800" height="450" fill="#bae6fd" />
          <path d="M0 264 Q400 236 800 264 L800 450 L0 450 Z" fill="#65a30d" />
          <path d="M0 300 Q400 278 800 300 L800 450 L0 450 Z" fill="#84cc16" />
          <polygon points="310,300 490,300 620,450 180,450" fill="#f1f5f9" opacity="0.82" />
          <path d="M220 330 L220 162 C220 64, 580 64, 580 162 L580 330" stroke="#ffffff" strokeWidth="18" fill="none" />
          {[260, 324, 400, 476, 540].map((rx, i) => (
            <circle key={rx} cx={rx} cy={96 + (i === 2 ? -8 : 10)} r="14" fill={i % 2 === 0 ? '#d62828' : '#f472b6'} />
          ))}
          <circle cx="96" cy="306" r="46" fill="#15803d" />
          <circle cx="704" cy="306" r="46" fill="#15803d" />
        </g>
      )}
      {scenarioId === 'travel' && (
        <g>
          <rect width="800" height="450" fill="#fef3c7" />
          <path d="M0 168 Q220 118 400 156 T800 144 L800 330 L0 330 Z" fill="#fde68a" />
          <rect x="64" y="138" width="128" height="190" rx="8" fill="#ffffff" />
          <path d="M96 328 L96 226 C96 196, 160 196, 160 226 L160 328 Z" fill="#bae6fd" />
          <rect x="608" y="138" width="128" height="190" rx="8" fill="#ffffff" />
          <path d="M640 328 L640 226 C640 196, 704 196, 704 226 L704 328 Z" fill="#bae6fd" />
          <rect x="0" y="324" width="800" height="126" fill="#e2e8f0" />
          <rect x="86" y="346" width="66" height="46" rx="8" fill="#b45309" />
          <rect x="648" y="346" width="66" height="46" rx="8" fill="#92400e" />
        </g>
      )}
      {scenarioId === 'rooftop' && (
        <g>
          <rect width="800" height="450" fill="#312e81" />
          <path d="M0 210 Q400 140 800 220 L800 330 L0 330 Z" fill="#f97316" opacity="0.4" />
          {[
            { x: 28, w: 86, h: 175 },
            { x: 128, w: 96, h: 215 },
            { x: 576, w: 96, h: 195 },
            { x: 686, w: 88, h: 225 },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={324 - b.h} width={b.w} height={b.h} fill="#1e293b" />
              <rect x={b.x + 16} y={348 - b.h} width="12" height="14" fill="#fde047" className="vs-twinkle" />
            </g>
          ))}
          <path d="M0 78 Q400 132 800 78" stroke="#cbd5e1" strokeWidth="2.5" fill="none" />
          {[90, 210, 330, 470, 590, 710].map(lx => (
            <circle key={lx} cx={lx} cy="102" r="6" fill="#fef08a" className="vs-twinkle" />
          ))}
          <rect x="0" y="320" width="800" height="130" fill="#78350f" />
        </g>
      )}
      {scenarioId === 'picnic' && (
        <g>
          <rect width="800" height="450" fill="#93c5fd" />
          <circle cx="670" cy="88" r="36" fill="#fef08a" />
          <path d="M0 248 Q260 206 540 250 T800 236 L800 450 L0 450 Z" fill="#62ad02" />
          <path d="M0 284 Q340 254 800 288 L800 450 L0 450 Z" fill="#72c206" />
          <polygon points="180,382 620,382 700,450 100,450" fill="#fff7ed" />
          <polygon points="240,382 320,382 280,450 180,450" fill="#d62828" opacity="0.72" />
          <polygon points="480,382 560,382 620,450 520,450" fill="#d62828" opacity="0.72" />
          <rect x="646" y="346" width="62" height="40" rx="8" fill="#b45309" />
        </g>
      )}

      {/* PAREJA PERFECTAMENTE CENTRADA LADO A LADO */}
      <g transform="translate(400, 406)">
        <ellipse cx="0" cy="0" rx="126" ry="11" fill="#0f172a" opacity="0.14" />

        <g transform={`translate(${brideX}, 0) rotate(${brideRot}) scale(0.98)`}>
          <FlatVectorCharacter
            character={bride}
            gender="female"
            poseClass={bridePoseClass}
            extendInnerArm={extendInnerArm}
            {...brideOverrides}
          />
        </g>

        <g transform={`translate(${groomX}, 45) rotate(${groomRot}) scale(0.98)`}>
          <FlatVectorCharacter
            character={groom}
            gender="male"
            poseClass={groomPoseClass}
            extendInnerArm={extendInnerArm}
            {...groomOverrides}
          />
        </g>

        {showHearts && (
          <g>
            {[
              { x: -12, y: -272, s: 0.95, d: '0s', c: '#E11D48' },
              { x: 6, y: -292, s: 0.68, d: '1.1s', c: '#F472B6' },
            ].map((h, i) => (
              <g key={i} className="vs-heart-float" style={{ animationDelay: h.d }}>
                <path
                  transform={`translate(${h.x}, ${h.y}) scale(${h.s})`}
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill={h.c}
                />
              </g>
            ))}
          </g>
        )}
      </g>

      {scenarioId === 'restaurant' && (
        <g>
          <ellipse cx="400" cy="408" rx="145" ry="30" fill="#fffbeb" />
          <rect x="394" y="366" width="12" height="24" rx="4" fill="#fef3c7" />
          <ellipse cx="400" cy="360" rx="5" ry="9" fill="#f59e0b" className="vs-twinkle" />
        </g>
      )}
    </svg>
  )
}
