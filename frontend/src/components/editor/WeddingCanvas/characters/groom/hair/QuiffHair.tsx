import { createScaler } from '../../geometry'
import type { HairStyleDef } from '../../types'

const QUIFF_DEFAULT_HIGHLIGHT = 'rgba(255, 255, 255, 0.24)'

export const QuiffHair: HairStyleDef = {
  Back: ({ hair, cheekRx }) => {
    const sx = createScaler(cheekRx)

    return (
      <path
        d={`M${sx(-28.4)} -100 C${sx(-31)} -112, ${sx(-32.2)} -124, ${sx(-30.5)} -134 C${sx(-29)} -141, ${sx(-24)} -144.5, ${sx(-18.5)} -144.5 C${sx(-14)} -148, ${sx(-6)} -152, ${sx(4)} -152 C${sx(14)} -152, ${sx(24)} -148, ${sx(28.5)} -140 C${sx(30.5)} -133, ${sx(31.2)} -115, ${sx(28.4)} -100 Z`}
        fill={hair}
      />
    )
  },

  Front: ({ hair, hairHighlight = QUIFF_DEFAULT_HIGHLIGHT, skinShade, cheekRx }) => {
    const sx = createScaler(cheekRx)

    return (
      <g>
        {/* Sombra suave bajo la línea frontal */}
        <path
          d={`M${sx(-24.2)} -117 C${sx(-23)} -122, ${sx(-20.8)} -125.5, ${sx(-17.8)} -127.2 C${sx(-13)} -125.8, ${sx(-8)} -124.8, ${sx(-2)} -124.5 C${sx(5)} -124.5, ${sx(11)} -125.8, ${sx(15)} -125.8 C${sx(19.8)} -125.8, ${sx(22.8)} -123.2, ${sx(24.2)} -118.8`}
          stroke={skinShade}
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.28"
        />

        {/* Silueta principal */}
        <path
          d={`M${sx(-28.2)} -100 C${sx(-30.6)} -109, ${sx(-32.2)} -120, ${sx(-31)} -129 C${sx(-30.2)} -136.5, ${sx(-25.5)} -142.5, ${sx(-18.5)} -143.5 C${sx(-17.8)} -149.8, ${sx(-10.5)} -153.2, ${sx(-1)} -153.5 C${sx(3.8)} -153.6, ${sx(7.8)} -154.2, ${sx(10.5)} -155.5 L${sx(10)} -152.2 C${sx(12.8)} -154.4, ${sx(15)} -157.4, ${sx(16.5)} -160.2 C${sx(17.2)} -157.8, ${sx(18.2)} -155.5, ${sx(19)} -153.8 C${sx(20.8)} -154.6, ${sx(22.4)} -155.6, ${sx(23.8)} -156.8 C${sx(26.5)} -153.5, ${sx(29.8)} -147, ${sx(29.2)} -139 C${sx(28.8)} -135.5, ${sx(27.5)} -133.5, ${sx(28)} -130 C${sx(30.8)} -124.5, ${sx(31.2)} -113, ${sx(28.2)} -100 L${sx(24.8)} -101 C${sx(25.2)} -108.5, ${sx(25.4)} -115, ${sx(24.2)} -119.5 C${sx(22.8)} -124, ${sx(19.8)} -126.8, ${sx(15)} -126.8 C${sx(8)} -126.8, ${sx(2)} -125.2, ${sx(-4)} -125.6 C${sx(-9.5)} -126, ${sx(-14.2)} -127, ${sx(-17.8)} -128.2 C${sx(-21.8)} -125.5, ${sx(-24.2)} -121.5, ${sx(-25)} -116.5 C${sx(-25.4)} -111, ${sx(-25.2)} -106, ${sx(-24.8)} -101 Z`}
          fill={hair}
        />

        {/* Sombra de la raya lateral y separación de volumen */}
        <g stroke="#000000" strokeLinecap="round" fill="none">
          <path d={`M${sx(-17.8)} -128.2 C${sx(-19.5)} -133, ${sx(-19.6)} -138.5, ${sx(-18.5)} -143.5`} strokeWidth="2" opacity="0.3" />
          <path d={`M${sx(15)} -126.8 C${sx(20)} -127.8, ${sx(24.5)} -129, ${sx(28)} -130`} strokeWidth="1.5" opacity="0.22" />
          <path d={`M${sx(-11)} -130.5 C${sx(-2)} -130, ${sx(13)} -130.5, ${sx(25.5)} -142.2`} strokeWidth="1.4" opacity="0.22" />
          <path d={`M${sx(-16.5)} -132.5 C${sx(-5)} -134.8, ${sx(12)} -136.8, ${sx(23.2)} -152.2`} strokeWidth="1.4" opacity="0.22" />
          <path d={`M${sx(-17)} -137.5 C${sx(-5)} -140.5, ${sx(10)} -142.8, ${sx(16.4)} -156.2`} strokeWidth="1.4" opacity="0.22" />
          <path d={`M${sx(-15.5)} -143.2 C${sx(-6)} -146.2, ${sx(6)} -147.2, ${sx(9.5)} -151.2`} strokeWidth="1.3" opacity="0.2" />
          <path d={`M${sx(-19.5)} -136.5 C${sx(-23.4)} -131.4, ${sx(-26.2)} -125.8, ${sx(-28)} -116.5`} strokeWidth="1.3" opacity="0.2" />
        </g>

        {/* Mechones en cinta */}
        <g fill={hairHighlight} opacity="0.82">
          <path d={`M${sx(-11)} -130.6 C${sx(-2)} -132.4, ${sx(12)} -132.2, ${sx(25.5)} -142.5 C${sx(13)} -130.8, ${sx(-2)} -130.2, ${sx(-11)} -130.6 Z`} />
          <path d={`M${sx(-16.5)} -132.5 C${sx(-7)} -137.5, ${sx(10)} -139.5, ${sx(23.2)} -152.5 C${sx(12)} -136.8, ${sx(-5)} -134.8, ${sx(-16.5)} -132.5 Z`} />
          <path d={`M${sx(-17)} -137.5 C${sx(-7)} -143.5, ${sx(8)} -145.5, ${sx(16.4)} -156.2 C${sx(10)} -142.8, ${sx(-5)} -140.5, ${sx(-17)} -137.5 Z`} />
          <path d={`M${sx(-15.5)} -143.2 C${sx(-7)} -149.2, ${sx(5)} -150, ${sx(9.5)} -151.2 C${sx(6)} -147.2, ${sx(-6)} -146.2, ${sx(-15.5)} -143.2 Z`} />
          <path d={`M${sx(-12.5)} -148.5 C${sx(-6.5)} -151.4, ${sx(0.5)} -152, ${sx(6.8)} -152.2 C${sx(0.5)} -150.2, ${sx(-6.5)} -149.4, ${sx(-12.5)} -148.5 Z`} />
        </g>

        {/* Mechones del lateral izquierdo */}
        <g fill={hairHighlight} opacity="0.62">
          <path d={`M${sx(-20)} -141.5 C${sx(-26.5)} -138, ${sx(-29.5)} -132.5, ${sx(-28.8)} -125.5 C${sx(-27.8)} -131.5, ${sx(-25)} -136.2, ${sx(-20)} -141.5 Z`} />
          <path d={`M${sx(-19.5)} -136.5 C${sx(-24.8)} -133.2, ${sx(-27.8)} -126.5, ${sx(-28)} -116.5 C${sx(-26.2)} -125.8, ${sx(-23.4)} -131.4, ${sx(-19.5)} -136.5 Z`} />
        </g>

        {/* Sutil contorno oscuro en la patilla derecha */}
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
  },
}