import React, { useId } from 'react'
import type { BrideCharacter, GroomCharacter } from '../../../types/character'

interface FlatVectorCharacterProps {
  character: GroomCharacter | BrideCharacter
  gender?: 'male' | 'female'
  portraitOnly?: boolean
  className?: string
  poseClass?: string
  extendInnerArm?: boolean
}

export default function FlatVectorCharacter({
  character,
  gender = 'female',
  portraitOnly = false,
  className = '',
  poseClass = '',
  extendInnerArm = false,
}: FlatVectorCharacterProps) {
  const uid = useId().replace(/:/g, '')
  const isBroad = character.build === 'robusto'
  const isChubby = character.build === 'gordito'
  const isSlim = character.build === 'slim'

  const shoulderW = isBroad ? 46 : isChubby ? 44 : isSlim ? 34 : 40
  const cheekRx = isChubby ? 31 : isSlim ? 26 : 28
  const skirtW = isBroad ? 62 : isChubby ? 64 : isSlim ? 50 : 56

  if (portraitOnly) {
    return (
      <svg viewBox="-62 -162 124 142" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id={`portrait-${uid}`}>
          <CharacterArtwork
            character={character}
            gender={gender}
            shoulderW={shoulderW}
            cheekRx={cheekRx}
            skirtW={skirtW}
            extendInnerArm={false}
          />
        </g>
      </svg>
    )
  }

  return (
    <g className={poseClass} id={`char-${uid}`}>
      <CharacterArtwork
        character={character}
        gender={gender}
        shoulderW={shoulderW}
        cheekRx={cheekRx}
        skirtW={skirtW}
        extendInnerArm={extendInnerArm}
      />
    </g>
  )
}

function CharacterArtwork({
  character,
  gender,
  shoulderW,
  cheekRx,
  skirtW,
  extendInnerArm,
}: {
  character: GroomCharacter | BrideCharacter
  gender: 'male' | 'female'
  shoulderW: number
  cheekRx: number
  skirtW: number
  extendInnerArm: boolean
}) {
  if (gender === 'male') {
    const groom = character as GroomCharacter
    const suit = groom.suit || '#1f232b'
    const lapel = groom.suitLapel || '#2b303a'
    const hairStyle: string = groom.hairStyle
    const hairHighlight = groom.hairHighlight || 'rgba(255, 255, 255, 0.28)'

    const renderBackHair = () => {
      switch (hairStyle) {
        case 'curly':
          return (
            <g fill={groom.hair}>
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
          )

        case 'wavy': {
          const s = cheekRx / 28
          const sx = (x: number) => Number((x * s).toFixed(1))

          return (
            <g fill={groom.hair}>
              {/* Base trasera contenida estrictamente dentro de la silueta frontal */}
              <path
                d={`M${sx(-28)} -104 C${sx(-30)} -124, ${sx(-26)} -144, ${sx(-14)} -148 C${sx(-2)} -152, ${sx(16)} -152, ${sx(26)} -144 C${sx(31)} -134, ${sx(30)} -120, ${sx(28)} -104 Z`}
              />
              {/* Caída suave detrás de la oreja izquierda */}
              <path
                d={`M${sx(-24)} -94 L${sx(-31.8)} -92 C${sx(-32.6)} -89.4, ${sx(-33.0)} -87.8, ${sx(-33.4)} -86.6 C${sx(-31.8)} -86.2, ${sx(-30.6)} -86.0, ${sx(-29.8)} -86.0 C${sx(-30.4)} -83.4, ${sx(-30.8)} -81.2, ${sx(-31.2)} -79.4 C${sx(-28.4)} -78.8, ${sx(-25.8)} -78.6, ${sx(-24)} -78.6 Z`}
              />
              {/* Caída suave detrás de la oreja derecha */}
              <path
                d={`M${sx(24)} -94 L${sx(31.8)} -92 C${sx(32.6)} -89.4, ${sx(33.0)} -87.8, ${sx(33.4)} -86.6 C${sx(31.8)} -86.2, ${sx(30.6)} -86.0, ${sx(29.8)} -86.0 C${sx(30.4)} -83.4, ${sx(30.8)} -81.2, ${sx(31.2)} -79.4 C${sx(28.4)} -78.8, ${sx(25.8)} -78.6, ${sx(24)} -78.6 Z`}
              />
            </g>
          )
        }

        case 'quiff': {
          const s = cheekRx / 28
          const sx = (x: number) => Number((x * s).toFixed(1))

          return (
            <path
              d={`M${sx(-28.4)} -100 C${sx(-31)} -112, ${sx(-32.2)} -124, ${sx(-30.5)} -134 C${sx(-29)} -141, ${sx(-24)} -144.5, ${sx(-18.5)} -144.5 C${sx(-14)} -148, ${sx(-6)} -152, ${sx(4)} -152 C${sx(14)} -152, ${sx(24)} -148, ${sx(28.5)} -140 C${sx(30.5)} -133, ${sx(31.2)} -115, ${sx(28.4)} -100 Z`}
              fill={groom.hair}
            />
          )
        }

        case 'buzz':
          return (
            <path
              d={`M${-cheekRx} -112 C${-cheekRx} -132, -14 -141, 0 -141 C14 -141, ${cheekRx} -132, ${cheekRx} -112 Z`}
              fill={groom.hair}
            />
          )

        case 'classic':
        default:
          return (
            <path
              d={`M${-cheekRx - 2} -104 C${-cheekRx - 4} -132, -20 -148, 0 -150 C20 -148, ${cheekRx + 4} -132, ${cheekRx + 2} -104 Z`}
              fill={groom.hair}
            />
          )
      }
    }

    const renderFrontHair = () => {
      switch (hairStyle) {
        case 'curly':
          return (
            <g>
              {/* Sombra sobre la frente */}
              <path
                d={`M${-cheekRx + 3} -118 Q-18 -124 -10 -122 Q0 -125 10 -122 Q18 -124 ${cheekRx - 3} -118`}
                stroke={groom.skinShade}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                opacity="0.32"
              />
              {/* Patillas + racimos de rizos */}
              <g fill={groom.hair}>
                <path
                  d={`M${-cheekRx - 0.5} -101 L${-cheekRx - 2} -116 L${-cheekRx + 3} -118 L${-cheekRx + 2.5} -101 Z`}
                />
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
          )

        case 'wavy': {
          const uid = useId().replace(/:/g, '')
          const s = cheekRx / 28
          const sx = (x: number) => Number((x * s).toFixed(1))
          const clipId = `wavy-clip-${uid}`

          const silhouetteD = [
            // Patilla izquierda redondeada y ajustada al borde de la cara
            `M${sx(-24.8)} -102`,
            `C${sx(-25.4)} -100.6, ${sx(-26.8)} -100.8, ${sx(-27.2)} -102.2`,
            `L${sx(-27.4)} -104.8`,
            // Borde superior apoyado sobre la oreja y curva lateral continua
            `C${sx(-30.6)} -105.2, ${sx(-34.2)} -112.5, ${sx(-37.0)} -114.4`,
            `C${sx(-35.4)} -116.4, ${sx(-35.2)} -119.0, ${sx(-36.2)} -121.8`,
            `C${sx(-37.0)} -124.2, ${sx(-36.4)} -131.2, ${sx(-35.2)} -135.8`,
            `C${sx(-33.2)} -143.0, ${sx(-27.5)} -151.5, ${sx(-18.5)} -151.5`,
            // Raya suave y domo limpio de la coronilla
            `C${sx(-15.2)} -151.5, ${sx(-13.0)} -150.6, ${sx(-11.2)} -149.8`,
            `C${sx(-7.2)} -155.2, ${sx(-1.5)} -158.0, ${sx(6.2)} -158.0`,
            `C${sx(19.5)} -158.0, ${sx(35.4)} -149.5, ${sx(35.8)} -136.0`,
            // Curva lateral derecha continua hasta la punta sobre la oreja
            `C${sx(36.0)} -131.2, ${sx(37.0)} -124.2, ${sx(36.2)} -121.8`,
            `C${sx(35.2)} -119.0, ${sx(35.4)} -116.4, ${sx(37.0)} -114.4`,
            `C${sx(34.2)} -112.5, ${sx(30.6)} -105.2, ${sx(27.4)} -104.8`,
            // Patilla derecha redondeada
            `L${sx(27.2)} -102.2`,
            `C${sx(26.8)} -100.8, ${sx(25.4)} -100.6, ${sx(24.8)} -102`,
            // Línea frontal suave sobre sienes y frente
            `C${sx(25.0)} -106.5, ${sx(25.0)} -111.5, ${sx(24.2)} -116.0`,
            `C${sx(23.0)} -121.2, ${sx(18.8)} -125.0, ${sx(13.0)} -128.4`,
            `C${sx(8.2)} -131.2, ${sx(3.8)} -131.0, ${sx(-0.8)} -130.0`,
            `C${sx(-5.8)} -129.0, ${sx(-10.8)} -131.0, ${sx(-15.8)} -129.8`,
            `C${sx(-20.8)} -128.6, ${sx(-23.5)} -123.5, ${sx(-24.2)} -116.0`,
            `C${sx(-25.0)} -111.5, ${sx(-25.0)} -106.5, ${sx(-24.8)} -102`,
            'Z',
          ].join(' ')

          const hairlineD = [
            `M${sx(24.8)} -111`,
            `C${sx(24.8)} -113, ${sx(24.6)} -114.5, ${sx(24.2)} -116.0`,
            `C${sx(23.0)} -121.2, ${sx(18.8)} -125.0, ${sx(13.0)} -128.4`,
            `C${sx(8.2)} -131.2, ${sx(3.8)} -131.0, ${sx(-0.8)} -130.0`,
            `C${sx(-5.8)} -129.0, ${sx(-10.8)} -131.0, ${sx(-15.8)} -129.8`,
            `C${sx(-20.8)} -128.6, ${sx(-23.5)} -123.5, ${sx(-24.2)} -116.0`,
            `C${sx(-24.6)} -114.5, ${sx(-24.8)} -113, ${sx(-24.8)} -111`,
          ].join(' ')

          // Sobrepasan ligeramente el contorno para que el clipPath las recorte limpias
          const rightWaves = [
            `M${sx(-8.8)} -149.8 C${sx(-0.5)} -157.0, ${sx(10.5)} -157.8, ${sx(22.8)} -151.5 C${sx(10.8)} -155.2, ${sx(-0.5)} -154.2, ${sx(-8.8)} -149.8 Z`,
            `M${sx(-9.2)} -144.6 C${sx(-0.8)} -152.4, ${sx(10.5)} -153.4, ${sx(21.2)} -147.8 C${sx(27.5)} -144.6, ${sx(33.2)} -141.6, ${sx(39.2)} -139.2 C${sx(33.0)} -140.0, ${sx(27.0)} -142.8, ${sx(20.6)} -145.6 C${sx(10.2)} -150.4, ${sx(-0.8)} -149.6, ${sx(-9.2)} -144.6 Z`,
            `M${sx(-9.0)} -139.6 C${sx(-0.5)} -147.0, ${sx(9.8)} -148.0, ${sx(19.6)} -142.4 C${sx(26.2)} -138.6, ${sx(32.0)} -134.8, ${sx(39.5)} -132.2 C${sx(31.8)} -133.2, ${sx(25.8)} -136.6, ${sx(19.0)} -140.0 C${sx(9.5)} -145.0, ${sx(-0.5)} -144.2, ${sx(-9.0)} -139.6 Z`,
            `M${sx(-7.8)} -134.8 C${sx(0.8)} -141.4, ${sx(9.8)} -141.8, ${sx(18.8)} -135.8 C${sx(25.2)} -131.6, ${sx(31.2)} -127.8, ${sx(39.8)} -125.0 C${sx(31.0)} -126.0, ${sx(24.8)} -129.6, ${sx(18.2)} -133.6 C${sx(9.4)} -139.0, ${sx(0.8)} -138.6, ${sx(-7.8)} -134.8 Z`,
            `M${sx(-4.2)} -131.2 C${sx(3.8)} -135.6, ${sx(11.4)} -134.8, ${sx(18.2)} -129.2 C${sx(24.2)} -124.4, ${sx(30.2)} -120.2, ${sx(39.5)} -117.6 C${sx(29.8)} -118.4, ${sx(23.6)} -122.6, ${sx(17.4)} -127.0 C${sx(10.8)} -132.2, ${sx(3.6)} -133.0, ${sx(-4.2)} -131.2 Z`,
          ]

          const leftWaves = [
            `M${sx(-12.8)} -148.2 C${sx(-21.2)} -150.2, ${sx(-28.6)} -146.8, ${sx(-35.8)} -139.2 C${sx(-28.4)} -144.2, ${sx(-21.0)} -147.4, ${sx(-12.8)} -148.2 Z`,
            `M${sx(-12.6)} -143.2 C${sx(-21.2)} -143.8, ${sx(-28.2)} -138.6, ${sx(-33.6)} -130.6 C${sx(-35.5)} -127.8, ${sx(-37.2)} -125.4, ${sx(-39.2)} -123.6 C${sx(-37.0)} -124.2, ${sx(-35.0)} -126.4, ${sx(-32.8)} -129.0 C${sx(-27.2)} -136.0, ${sx(-20.8)} -141.2, ${sx(-12.6)} -143.2 Z`,
            `M${sx(-13.0)} -137.8 C${sx(-21.4)} -136.8, ${sx(-27.2)} -130.6, ${sx(-31.8)} -122.4 C${sx(-33.8)} -118.8, ${sx(-35.8)} -116.2, ${sx(-39.0)} -114.5 C${sx(-35.4)} -115.0, ${sx(-33.2)} -117.4, ${sx(-31.0)} -120.8 C${sx(-26.2)} -128.4, ${sx(-20.8)} -134.4, ${sx(-13.0)} -137.8 Z`,
            `M${sx(-15.8)} -132.2 C${sx(-21.8)} -128.4, ${sx(-25.4)} -122.2, ${sx(-26.4)} -114.5 C${sx(-26.8)} -111.2, ${sx(-26.8)} -108.0, ${sx(-26.2)} -104.8 C${sx(-25.8)} -108.0, ${sx(-25.6)} -111.2, ${sx(-25.2)} -114.6 C${sx(-24.0)} -121.8, ${sx(-20.8)} -127.4, ${sx(-15.8)} -132.2 Z`,
          ]

          const rightTempleWave = `M${sx(25.2)} -117.5 C${sx(29.0)} -114.8, ${sx(33.5)} -112.8, ${sx(38.8)} -112.2 C${sx(33.2)} -111.5, ${sx(28.6)} -113.4, ${sx(25.2)} -117.5 Z`

          return (
            <g>
              <defs>
                <clipPath id={clipId}>
                  <path d={silhouetteD} />
                </clipPath>
              </defs>

              {/* Sombra sobre la frente (sin extenderse a la punta de las patillas) */}
              <path
                d={hairlineD}
                transform="translate(0, 1.4)"
                stroke={groom.skinShade}
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
                opacity="0.2"
              />

              {/* Silueta base limpia */}
              <path d={silhouetteD} fill={groom.hair} />

              {/* Ondas, sombras y raya recortadas exactamente por la silueta */}
              <g clipPath={`url(#${clipId})`}>
                <path
                  d={`M${sx(-10.2)} -131.5 C${sx(-11.5)} -137, ${sx(-12.2)} -143, ${sx(-11.2)} -149.8`}
                  stroke="#000000"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.14"
                />

                <g fill="#000000" opacity="0.14" transform="translate(0, 1.3)">
                  {rightWaves.map((d, i) => (
                    <path key={`rs-${i}`} d={d} />
                  ))}
                  {leftWaves.map((d, i) => (
                    <path key={`ls-${i}`} d={d} />
                  ))}
                  <path d={rightTempleWave} />
                </g>

                <g fill={hairHighlight} opacity="0.72">
                  {rightWaves.map((d, i) => (
                    <path key={`rh-${i}`} d={d} />
                  ))}
                </g>

                <g fill={hairHighlight} opacity="0.56">
                  {leftWaves.map((d, i) => (
                    <path key={`lh-${i}`} d={d} />
                  ))}
                  <path d={rightTempleWave} />
                </g>

                <path
                  d={`M${sx(25.8)} -114.2 C${sx(26.4)} -110.8, ${sx(26.4)} -107.6, ${sx(26.0)} -104.2`}
                  stroke={hairHighlight}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.38"
                />
              </g>
            </g>
          )
        }
        case 'quiff': {
          const s = cheekRx / 28
          const sx = (x: number) => Number((x * s).toFixed(1))

          return (
            <g>
              {/* Sombra suave bajo la línea frontal */}
              <path
                d={`M${sx(-24.2)} -117 C${sx(-23)} -122, ${sx(-20.8)} -125.5, ${sx(-17.8)} -127.2 C${sx(-13)} -125.8, ${sx(-8)} -124.8, ${sx(-2)} -124.5 C${sx(5)} -124.5, ${sx(11)} -125.8, ${sx(15)} -125.8 C${sx(19.8)} -125.8, ${sx(22.8)} -123.2, ${sx(24.2)} -118.8`}
                stroke={groom.skinShade}
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
                opacity="0.28"
              />

              {/* Silueta principal: lateral izquierdo, escalón de la raya, cresta de 3 puntas y patillas */}
              <path
                d={`M${sx(-28.2)} -100 C${sx(-30.6)} -109, ${sx(-32.2)} -120, ${sx(-31)} -129 C${sx(-30.2)} -136.5, ${sx(-25.5)} -142.5, ${sx(-18.5)} -143.5 C${sx(-17.8)} -149.8, ${sx(-10.5)} -153.2, ${sx(-1)} -153.5 C${sx(3.8)} -153.6, ${sx(7.8)} -154.2, ${sx(10.5)} -155.5 L${sx(10)} -152.2 C${sx(12.8)} -154.4, ${sx(15)} -157.4, ${sx(16.5)} -160.2 C${sx(17.2)} -157.8, ${sx(18.2)} -155.5, ${sx(19)} -153.8 C${sx(20.8)} -154.6, ${sx(22.4)} -155.6, ${sx(23.8)} -156.8 C${sx(26.5)} -153.5, ${sx(29.8)} -147, ${sx(29.2)} -139 C${sx(28.8)} -135.5, ${sx(27.5)} -133.5, ${sx(28)} -130 C${sx(30.8)} -124.5, ${sx(31.2)} -113, ${sx(28.2)} -100 L${sx(24.8)} -101 C${sx(25.2)} -108.5, ${sx(25.4)} -115, ${sx(24.2)} -119.5 C${sx(22.8)} -124, ${sx(19.8)} -126.8, ${sx(15)} -126.8 C${sx(8)} -126.8, ${sx(2)} -125.2, ${sx(-4)} -125.6 C${sx(-9.5)} -126, ${sx(-14.2)} -127, ${sx(-17.8)} -128.2 C${sx(-21.8)} -125.5, ${sx(-24.2)} -121.5, ${sx(-25)} -116.5 C${sx(-25.4)} -111, ${sx(-25.2)} -106, ${sx(-24.8)} -101 Z`}
                fill={groom.hair}
              />

              {/* Sombra de la raya lateral y separación de volumen */}
              <g stroke="#000000" strokeLinecap="round" fill="none">
                {/* Pliegue de la raya */}
                <path
                  d={`M${sx(-17.8)} -128.2 C${sx(-19.5)} -133, ${sx(-19.6)} -138.5, ${sx(-18.5)} -143.5`}
                  strokeWidth="2"
                  opacity="0.3"
                />
                {/* Separación entre el volumen superior y la patilla derecha */}
                <path
                  d={`M${sx(15)} -126.8 C${sx(20)} -127.8, ${sx(24.5)} -129, ${sx(28)} -130`}
                  strokeWidth="1.5"
                  opacity="0.22"
                />
                {/* Surcos bajo cada onda del quiff */}
                <path
                  d={`M${sx(-11)} -130.5 C${sx(-2)} -130, ${sx(13)} -130.5, ${sx(25.5)} -142.2`}
                  strokeWidth="1.4"
                  opacity="0.22"
                />
                <path
                  d={`M${sx(-16.5)} -132.5 C${sx(-5)} -134.8, ${sx(12)} -136.8, ${sx(23.2)} -152.2`}
                  strokeWidth="1.4"
                  opacity="0.22"
                />
                <path
                  d={`M${sx(-17)} -137.5 C${sx(-5)} -140.5, ${sx(10)} -142.8, ${sx(16.4)} -156.2`}
                  strokeWidth="1.4"
                  opacity="0.22"
                />
                <path
                  d={`M${sx(-15.5)} -143.2 C${sx(-6)} -146.2, ${sx(6)} -147.2, ${sx(9.5)} -151.2`}
                  strokeWidth="1.3"
                  opacity="0.2"
                />
                {/* Surco en el lateral izquierdo */}
                <path
                  d={`M${sx(-19.5)} -136.5 C${sx(-23.4)} -131.4, ${sx(-26.2)} -125.8, ${sx(-28)} -116.5`}
                  strokeWidth="1.3"
                  opacity="0.2"
                />
              </g>

              {/* Mechones en cinta (más anchos al centro, afinados en las puntas) */}
              <g fill={groom.hairHighlight || 'rgba(255, 255, 255, 0.24)'} opacity="0.82">
                {/* Onda 1: base sobre la frente hacia el lateral derecho */}
                <path
                  d={`M${sx(-11)} -130.6 C${sx(-2)} -132.4, ${sx(12)} -132.2, ${sx(25.5)} -142.5 C${sx(13)} -130.8, ${sx(-2)} -130.2, ${sx(-11)} -130.6 Z`}
                />
                {/* Onda 2: barrido principal hacia la punta derecha */}
                <path
                  d={`M${sx(-16.5)} -132.5 C${sx(-7)} -137.5, ${sx(10)} -139.5, ${sx(23.2)} -152.5 C${sx(12)} -136.8, ${sx(-5)} -134.8, ${sx(-16.5)} -132.5 Z`}
                />
                {/* Onda 3: barrido medio hacia la punta más alta */}
                <path
                  d={`M${sx(-17)} -137.5 C${sx(-7)} -143.5, ${sx(8)} -145.5, ${sx(16.4)} -156.2 C${sx(10)} -142.8, ${sx(-5)} -140.5, ${sx(-17)} -137.5 Z`}
                />
                {/* Onda 4: onda superior hacia la primera punta */}
                <path
                  d={`M${sx(-15.5)} -143.2 C${sx(-7)} -149.2, ${sx(5)} -150, ${sx(9.5)} -151.2 C${sx(6)} -147.2, ${sx(-6)} -146.2, ${sx(-15.5)} -143.2 Z`}
                />
                {/* Onda 5: brillo suave en la coronilla izquierda */}
                <path
                  d={`M${sx(-12.5)} -148.5 C${sx(-6.5)} -151.4, ${sx(0.5)} -152, ${sx(6.8)} -152.2 C${sx(0.5)} -150.2, ${sx(-6.5)} -149.4, ${sx(-12.5)} -148.5 Z`}
                />
              </g>

              {/* Mechones del lateral izquierdo */}
              <g fill={groom.hairHighlight || 'rgba(255, 255, 255, 0.24)'} opacity="0.62">
                <path
                  d={`M${sx(-20)} -141.5 C${sx(-26.5)} -138, ${sx(-29.5)} -132.5, ${sx(-28.8)} -125.5 C${sx(-27.8)} -131.5, ${sx(-25)} -136.2, ${sx(-20)} -141.5 Z`}
                />
                <path
                  d={`M${sx(-19.5)} -136.5 C${sx(-24.8)} -133.2, ${sx(-27.8)} -126.5, ${sx(-28)} -116.5 C${sx(-26.2)} -125.8, ${sx(-23.4)} -131.4, ${sx(-19.5)} -136.5 Z`}
                />
              </g>

              {/* Sutil contorno oscuro en la zona inferior de la patilla derecha */}
              <path
                d={`M${sx(27.8)} -126 C${sx(29)} -118, ${sx(29)} -110, ${sx(27.4)} -102`}
                stroke="#000000"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
                opacity="0.16"
              />
            </g>
          )
        }

        case 'buzz': {
          const uid = useId().replace(/:/g, '')
          const hasBeard = groom.beard === 'stubble' || groom.beard === 'full'
          const isStubble = groom.beard === 'stubble'
          const gradId = `buzz-fade-${uid}`
          const outerY = hasBeard ? -104 : -101
          const outerX = hasBeard ? cheekRx - 0.5 : cheekRx - 0.85

          const hairPath = hasBeard
            ? `M${-outerX} ${outerY} L${-cheekRx} -112 C${-cheekRx} -132, -14 -142, 0 -142 C14 -142, ${cheekRx} -132, ${cheekRx} -112 L${outerX} ${outerY} L${cheekRx - 4} -102 C${cheekRx - 3.4} -105.5, ${cheekRx - 2.9} -109, ${cheekRx - 2.5} -112 C${cheekRx - 2.9} -121, ${cheekRx - 4.5} -124, 17 -126 Q0 -128 -17 -126 C${-cheekRx + 4.5} -124, ${-cheekRx + 2.9} -121, ${-cheekRx + 2.5} -112 C${-cheekRx + 2.9} -109, ${-cheekRx + 3.4} -105.5, ${-cheekRx + 4} -102 Z`
            : `M${-outerX} ${outerY} L${-cheekRx} -112 C${-cheekRx} -132, -14 -142, 0 -142 C14 -142, ${cheekRx} -132, ${cheekRx} -112 L${outerX} ${outerY} L${cheekRx - 2.3} -103 C${cheekRx - 2.6} -106, ${cheekRx - 2.6} -109, ${cheekRx - 2.5} -112 C${cheekRx - 2.9} -121, ${cheekRx - 4.5} -124, 17 -126 Q0 -128 -17 -126 C${-cheekRx + 4.5} -124, ${-cheekRx + 2.9} -121, ${-cheekRx + 2.5} -112 C${-cheekRx + 2.6} -109, ${-cheekRx + 2.6} -106, ${-cheekRx + 2.3} -103 Z`

          return (
            <g>
              {groom.beard !== 'full' && (
                <defs>
                  <linearGradient
                    id={gradId}
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="-114"
                    x2="0"
                    y2={isStubble ? '-102' : '-101'}
                  >
                    <stop offset="0%" stopColor={groom.hair} stopOpacity="1" />
                    <stop offset="55%" stopColor={groom.hair} stopOpacity={isStubble ? '0.52' : '0.45'} />
                    {isStubble && <stop offset="85%" stopColor={groom.hair} stopOpacity="0.27" />}
                    <stop offset="100%" stopColor={groom.hair} stopOpacity={isStubble ? '0.26' : '0'} />
                  </linearGradient>
                </defs>
              )}

              <path d={hairPath} fill={groom.beard === 'full' ? groom.hair : `url(#${gradId})`} />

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
        }

        case 'classic':
        default:
          return (
            <g>
              <path
                d={`M${-cheekRx + 3} -118 Q-17 -124 -14 -127 Q-4 -123 12 -126 Q22 -126 ${cheekRx - 4} -118`}
                stroke={groom.skinShade}
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
                opacity="0.35"
              />
              <path
                d={`M${-cheekRx - 0.5} -101 L${-cheekRx - 1.5} -114 C${-cheekRx - 3} -132, -22 -147, -14 -149 C-6 -154, 14 -154, 24 -144 C${cheekRx + 4} -134, ${cheekRx + 3.5} -120, ${cheekRx + 0.5} -101 L${cheekRx - 2.5} -101 C${cheekRx - 2.5} -112, ${cheekRx - 3} -120, ${cheekRx - 5} -121 Q12 -128 -4 -126 Q-12 -124 -15 -129 C-19 -124, ${-cheekRx + 3} -116, ${-cheekRx + 2.5} -101 Z`}
                fill={groom.hair}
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
          )
      }
    }

    return (
      <g>
        {renderBackHair()}
        <ellipse cx={-cheekRx - 2} cy="-98" rx="6" ry="9" fill={groom.skin} />
        <ellipse cx={cheekRx + 2} cy="-98" rx="6" ry="9" fill={groom.skin} />
        <rect x="-11" y="-68" width="22" height="24" rx="7" fill={groom.skin} />
        <rect x="-22" y="68" width="19" height="76" rx="7" fill={suit} />
        <rect x="3" y="68" width="19" height="76" rx="7" fill={suit} />
        <path d="M-28 144 C-28 138, -14 136, -2 140 L-2 152 L-28 152 Z" fill="#14161a" />
        <path d="M28 144 C28 138, 14 136, 2 140 L2 152 L28 152 Z" fill="#14161a" />
        {extendInnerArm ? (
          <g>
            <path d={`M${-shoulderW + 4} -36 L-50 22`} stroke={suit} strokeWidth="18" strokeLinecap="round" />
            <circle cx="-50" cy="24" r="7" fill={groom.skin} />
          </g>
        ) : (
          <g>
            <rect x={-shoulderW - 12} y="-42" width="18" height="84" rx="9" fill={suit} />
            <rect x={-shoulderW - 10} y="36" width="14" height="6" rx="3" fill="#ffffff" />
            <circle cx={-shoulderW - 3} cy="48" r="7" fill={groom.skin} />
          </g>
        )}
        <g>
          <rect x={shoulderW - 6} y="-42" width="18" height="84" rx="9" fill={suit} />
          <rect x={shoulderW - 4} y="36" width="14" height="6" rx="3" fill="#ffffff" />
          <circle cx={shoulderW + 3} cy="48" r="7" fill={groom.skin} />
        </g>
        <path d={`M${-shoulderW} -46 L${shoulderW} -46 L${shoulderW - 5} 74 L${-shoulderW + 5} 74 Z`} fill={suit} />
        <rect x={-shoulderW + 4} y="-48" width={shoulderW * 2 - 8} height="16" rx="8" fill={suit} />
        <path d="M-16 -46 L16 -46 L11 32 L-11 32 Z" fill="#ffffff" />
        <line x1="-6" y1="-34" x2="-6" y2="28" stroke="#e9eef5" strokeWidth="1.4" />
        <line x1="6" y1="-34" x2="6" y2="28" stroke="#e9eef5" strokeWidth="1.4" />
        {[-24, -10, 4, 18].map(by => (
          <circle key={by} cx="0" cy={by} r="2.2" fill="#cbd5e1" />
        ))}
        <path d="M-16 -46 L-30 -32 L-14 22 L-11 32 Z" fill={lapel} />
        <path d="M16 -46 L30 -32 L14 22 L11 32 Z" fill={lapel} />
        <polygon points="16,-14 29,-18 31,-11 18,-8" fill={groom.pocketSquare} />
        {groom.tieType === 'bowtie' ? (
          <g transform="translate(0, -40)">
            <polygon points="-12,-5.5 -2,-1 -2,1 -12,5.5" fill={groom.tieColor} />
            <polygon points="12,-5.5 2,-1 2,1 12,5.5" fill={groom.tieColor} />
            <rect x="-3.2" y="-3.2" width="6.4" height="6.4" rx="2" fill={groom.tieColor} />
          </g>
        ) : (
          <g transform="translate(0, -43)">
            <polygon points="-4,0 4,0 3,6 -3,6" fill={groom.tieColor} />
            <polygon points="-3,6 3,6 4.5,48 0,56 -4.5,48" fill={groom.tieColor} />
          </g>
        )}
        <path
          d={`M${-cheekRx} -112 C${-cheekRx} -132, -14 -138, 0 -138 C14 -138, ${cheekRx} -132, ${cheekRx} -112 L${cheekRx - 2} -86 C${cheekRx - 2} -66, 12 -60, 0 -60 C-12 -60, ${-cheekRx + 2} -66, ${-cheekRx + 2} -86 Z`}
          fill={groom.skin}
        />
        {groom.beard === 'stubble' && (
          <g>
            {/* Sigue el contorno de la cara: patillas, mandíbula, mentón y bigote */}
            <path
              d={`M${-cheekRx + 0.5} -104 L${-cheekRx + 2} -86 C${-cheekRx + 2} -66, -12 -60, 0 -60 C12 -60, ${cheekRx - 2} -66, ${cheekRx - 2} -86 L${cheekRx - 0.5} -104 L${cheekRx - 4} -102 C${cheekRx - 5} -88, 16 -83, 9 -84 Q4 -86 0 -84 Q-4 -86 -9 -84 C-16 -83, ${-cheekRx + 5} -88, ${-cheekRx + 4} -102 Z`}
              fill={groom.hair}
              opacity="0.26"
            />
            {/* Hueco alrededor de los labios */}
            <ellipse cx="0" cy="-76.5" rx="10.5" ry="4.8" fill={groom.skin} />
          </g>
        )}
        {groom.beard === 'mustache' && (
          <path
            d="M0 -86.5 C4 -89.5, 11 -87.5, 15 -81 C10 -82.5, 4 -80.5, 0 -83 C-4 -80.5, -10 -82.5, -15 -81 C-11 -87.5, -4 -89.5, 0 -86.5 Z"
            fill={groom.hair}
          />
        )}
        {groom.beard === 'full' && (
          <path
            d={`M${-cheekRx + 0.5} -104 L${-cheekRx + 1} -86 C${-cheekRx + 1} -66, -14 -56, 0 -56 C14 -56, ${cheekRx - 1} -66, ${cheekRx - 1} -86 L${cheekRx - 0.5} -104 L${cheekRx - 4} -102 C${cheekRx - 5} -90, 16 -85, 9 -86 Q4 -88 0 -85.5 Q-4 -88 -9 -86 C-16 -85, ${-cheekRx + 5} -90, ${-cheekRx + 4} -102 Z`}
            fill="#352116"
          />
        )}
        <path d="M-17 -109 Q-11 -114 -5 -110" stroke={groom.hair} strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M5 -110 Q11 -114 17 -109" stroke={groom.hair} strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <circle cx="-11" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
        <circle cx="11" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
        <path d="M0 -99 Q4 -92 -1 -89" stroke={groom.skinShade} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path
          d={groom.beard === 'full' ? 'M-7 -77 Q0 -72 7 -77' : 'M-8 -79 Q0 -73 8 -79'}
          stroke={groom.beard === 'full' ? groom.skinShade : '#9a5b47'}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        {renderFrontHair()}
      </g>
    )
  }

  const bride = character as BrideCharacter
  return (
    <g>
      {bride.hairStyle === 'updo' ? (
        <circle cx="0" cy="-146" r="15" fill={bride.hair} />
      ) : bride.hairStyle === 'curly_full' ? (
        <path
          d="M-34 -108 C-44 -86, -42 -48, -28 -36 L28 -36 C42 -48, 44 -86, 34 -108 C28 -140, -28 -140, -34 -108 Z"
          fill={bride.hair}
        />
      ) : (
        <path
          d={
            bride.hairStyle === 'shoulder_wavy'
              ? 'M-31 -110 C-36 -84, -38 -60, -28 -48 L28 -48 C38 -60, 36 -84, 31 -110 C26 -138, -26 -138, -31 -110 Z'
              : 'M-31 -112 C-38 -76, -42 -34, -34 -6 C-26 -2, -14 -8, 0 -8 C14 -8, 26 -2, 34 -6 C42 -34, 38 -76, 31 -112 C26 -142, -26 -142, -31 -112 Z'
          }
          fill={bride.hair}
        />
      )}
      <ellipse cx={-cheekRx} cy="-98" rx="5.5" ry="8" fill={bride.skin} />
      <ellipse cx={cheekRx} cy="-98" rx="5.5" ry="8" fill={bride.skin} />
      <rect x="-9" y="-68" width="18" height="22" rx="7" fill={bride.skin} />
      <path
        d="M-24 -38 C-38 -16, -34 10, -16 24"
        stroke={bride.skin}
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      {extendInnerArm ? (
        <g>
          <path d="M24 -38 L48 22" stroke={bride.skin} strokeWidth="12" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="24" r="6.5" fill={bride.skin} />
        </g>
      ) : (
        <path
          d="M24 -38 C38 -16, 34 10, 16 24"
          stroke={bride.skin}
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
      )}
      <path d={`M-22 6 L22 6 L${skirtW} 152 L${-skirtW} 152 Z`} fill={bride.dress} />
      <path d="M-10 14 L-24 150" stroke={bride.dressShade} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 14 L24 150" stroke={bride.dressShade} strokeWidth="2.2" strokeLinecap="round" />
      {bride.dressStyle === 'sweetheart' ? (
        <path d="M-22 -36 Q-10 -42 0 -30 Q10 -42 22 -36 L24 10 L-24 10 Z" fill={bride.dress} />
      ) : bride.dressStyle === 'offshoulder' ? (
        <>
          <path d="M-26 -34 Q0 -22 26 -34 L24 10 L-24 10 Z" fill={bride.dress} />
          <ellipse cx="0" cy="-32" rx="26" ry="5.5" fill={bride.dress} />
        </>
      ) : (
        <path d="M-22 -46 L-10 -46 L0 -18 L10 -46 L22 -46 L24 10 L-24 10 Z" fill={bride.dress} />
      )}
      <rect x="-22" y="4" width="44" height="4" rx="2" fill={bride.dressShade} opacity="0.7" />
      <g className="vs-bouquet">
        <ellipse cx="-18" cy="18" rx="11" ry="5.5" transform="rotate(-32 -18 18)" fill="#2a6f3d" />
        <ellipse cx="18" cy="18" rx="11" ry="5.5" transform="rotate(32 18 18)" fill="#2a6f3d" />
        <ellipse cx="0" cy="40" rx="7" ry="11" fill="#2a6f3d" />
        <polygon points="-8,28 8,28 4,52 -4,52" fill="#2a6f3d" />
        <rect x="-8" y="38" width="16" height="5" rx="2.5" fill={bride.ribbonColor} />
        {[
          { cx: -10, cy: 14 },
          { cx: 10, cy: 14 },
          { cx: -14, cy: 25 },
          { cx: 14, cy: 25 },
          { cx: 0, cy: 20 },
        ].map((rose, i) => (
          <g key={i}>
            <circle cx={rose.cx} cy={rose.cy} r="8.2" fill={bride.bouquetColor} />
            <path
              d={`M${rose.cx - 3.5} ${rose.cy} C${rose.cx - 2.5} ${rose.cy - 4.5}, ${rose.cx + 3.5} ${rose.cy - 4.5}, ${rose.cx + 3.5} ${rose.cy}`}
              stroke={bride.bouquetDark}
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ))}
        <circle cx="-15" cy="24" r="6" fill={bride.skin} />
        {!extendInnerArm && <circle cx="15" cy="24" r="6" fill={bride.skin} />}
      </g>
      <ellipse cx="0" cy="-98" rx={cheekRx} ry="36" fill={bride.skin} />
      <ellipse cx="-14" cy="-90" rx="6" ry="3.5" fill="#f43f5e" opacity="0.22" />
      <ellipse cx="14" cy="-90" rx="6" ry="3.5" fill="#f43f5e" opacity="0.22" />
      {bride.freckles && (
        <g fill={bride.skinShade} opacity="0.8">
          <circle cx="-14" cy="-93" r="1.1" />
          <circle cx="-10" cy="-91" r="1.1" />
          <circle cx="10" cy="-91" r="1.1" />
          <circle cx="14" cy="-93" r="1.1" />
        </g>
      )}
      <path d="M-16 -108 Q-10 -113 -4 -109" stroke={bride.hair} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M4 -109 Q10 -113 16 -108" stroke={bride.hair} strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="-10" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
      <circle cx="10" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
      <path d="M0 -99 Q3 -92 -1 -89" stroke={bride.skinShade} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M-8 -81 Q0 -75 8 -81" stroke="#ec4899" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path
        d="M-30 -104 C-30 -132, -16 -138, 0 -138 C16 -138, 30 -132, 30 -104 C22 -118, 11 -126, 0 -130 C-11 -126, -22 -118, -30 -104 Z"
        fill={bride.hair}
      />
      <path
        d="M-30 -108 C-36 -78, -36 -46, -31 -18"
        stroke={bride.hairHighlight}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M30 -108 C36 -78, 36 -46, 31 -18"
        stroke={bride.hairHighlight}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  )
}
