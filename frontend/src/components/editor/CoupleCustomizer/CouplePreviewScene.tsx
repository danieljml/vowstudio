import type { BrideCharacter, GroomCharacter } from '../../../types/character'
import FlatVectorCharacter from '../WeddingCanvas/FlatVectorCharacter'
import type { BrideAppearanceProps, GroomAppearanceProps } from '../WeddingCanvas/characters/types'

interface CouplePreviewSceneProps {
  bride: BrideCharacter
  brideOverrides: BrideAppearanceProps
  groom: GroomCharacter
  groomOverrides: GroomAppearanceProps
}

export function CouplePreviewScene({ bride, brideOverrides, groom, groomOverrides }: CouplePreviewSceneProps) {
  const COUPLE_SCALE = 0.76
  const BRIDE_Y = 316 // si se pasa hacia abajo o queda un poco arriba, ajústalo (p. ej.308 - 320)
  const GROOM_Y_OFFSET = 40 // baja al novio ~40px más para que sus pies igualen a los de la novia
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-100 bg-[#f7d8bc]">
      <svg viewBox="0 0 340 340" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="customizerSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f38b82" />
            <stop offset="48%" stopColor="#f7bc9c" />
            <stop offset="100%" stopColor="#fbe3c6" />
          </linearGradient>
        </defs>
        {/* Cielo y nubes */}
        <rect width="340" height="340" fill="url(#customizerSky)" />
        <g fill="#f9d8c4" opacity="0.55">
          <ellipse cx="72" cy="70" rx="52" ry="12" />
          <ellipse cx="268" cy="90" rx="56" ry="13" />
          <ellipse cx="182" cy="126" rx="44" ry="9" />
        </g>
        {/* Colinas */}
        <path d="M0 198 Q95 162 195 190 T340 182 L340 340 L0 340 Z" fill="#b7c88d" />
        <path d="M0 226 Q88 188 180 220 T340 210 L340 340 L0 340 Z" fill="#98b46d" />
        {/* Río serpenteante */}
        <path
          d="M276 206 C252 218, 224 226, 232 246 C242 268, 286 270, 294 294 L340 294 L340 264 C308 258, 266 250, 268 234 C270 220, 298 214, 314 206 Z"
          fill="#a9d6e5"
          opacity="0.9"
        />
        {/* Primer plano */}
        <path d="M0 270 Q110 242 210 268 T340 262 L340 340 L0 340 Z" fill="#819e57" />
        {/* Sombra de la pareja */}
        <ellipse cx="170" cy="316" rx="92" ry="9" fill="#5e783d" opacity="0.4" />
        {/* Corazones flotantes */}
        <g fill="#ea586f">
          <path
            transform="translate(88 112) scale(0.85) rotate(-14)"
            d="M0 4 C0 -2, -9 -4, -9 3 C-9 8, 0 13, 0 13 C0 13, 9 8, 9 3 C9 -4, 0 -2, 0 4 Z"
          />
          <path
            transform="translate(274 96) scale(0.95) rotate(12)"
            d="M0 4 C0 -2, -9 -4, -9 3 C-9 8, 0 13, 0 13 C0 13, 9 8, 9 3 C9 -4, 0 -2, 0 4 Z"
          />
          <path
            transform="translate(178 96) scale(0.62) rotate(-8)"
            d="M0 4 C0 -2, -9 -4, -9 3 C-9 8, 0 13, 0 13 C0 13, 9 8, 9 3 C9 -4, 0 -2, 0 4 Z"
            opacity="0.85"
          />
          <path
            transform="translate(262 152) scale(0.72) rotate(16)"
            d="M0 4 C0 -2, -9 -4, -9 3 C-9 8, 0 13, 0 13 C0 13, 9 8, 9 3 C9 -4, 0 -2, 0 4 Z"
          />
          <path
            transform="translate(74 176) scale(0.68) rotate(-12)"
            d="M0 4 C0 -2, -9 -4, -9 3 C-9 8, 0 13, 0 13 C0 13, 9 8, 9 3 C9 -4, 0 -2, 0 4 Z"
          />
        </g>
        {/* Briznas de hierba */}
        <g stroke="#698541" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.7">
          <path d="M52 290 L48 282 M52 290 L56 283" />
          <path d="M294 316 L290 307 M294 316 L299 308" />
        </g>

        {/* Pareja tomada de la mano */}
        <g transform={`translate(132, ${BRIDE_Y}) scale(${COUPLE_SCALE})`}>
          <FlatVectorCharacter character={bride} gender="female" extendInnerArm {...brideOverrides} />
        </g>
        <g transform={`translate(208, ${BRIDE_Y + GROOM_Y_OFFSET}) scale(${COUPLE_SCALE})`}>
          <FlatVectorCharacter character={groom} gender="male" extendInnerArm {...groomOverrides} />
        </g>
      </svg>
    </div>
  )
}
