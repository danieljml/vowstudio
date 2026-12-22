import React, { useId } from 'react';
import type { BrideCharacter, GroomCharacter } from '../../../types/character';

interface FlatVectorCharacterProps {
  character: GroomCharacter | BrideCharacter;
  gender?: 'male' | 'female';
  portraitOnly?: boolean;
  className?: string;
  poseClass?: string;
  extendInnerArm?: boolean;
}

export default function FlatVectorCharacter({
  character,
  gender = 'female',
  portraitOnly = false,
  className = '',
  poseClass = '',
  extendInnerArm = false
}: FlatVectorCharacterProps) {
  const uid = useId().replace(/:/g, '');
  const isBroad = character.build === 'robusto';
  const isChubby = character.build === 'gordito';
  const isSlim = character.build === 'slim';

  const shoulderW = isBroad ? 46 : isChubby ? 44 : isSlim ? 34 : 40;
  const cheekRx = isChubby ? 31 : isSlim ? 26 : 28;
  const skirtW = isBroad ? 62 : isChubby ? 64 : isSlim ? 50 : 56;

  if (portraitOnly) {
    return (
      <svg viewBox="-62 -154 124 134" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id={`portrait-${uid}`}>
          <CharacterArtwork character={character} gender={gender} shoulderW={shoulderW} cheekRx={cheekRx} skirtW={skirtW} extendInnerArm={false} />
        </g>
      </svg>
    );
  }

  return (
    <g className={poseClass} id={`char-${uid}`}>
      <CharacterArtwork character={character} gender={gender} shoulderW={shoulderW} cheekRx={cheekRx} skirtW={skirtW} extendInnerArm={extendInnerArm} />
    </g>
  );
}

function CharacterArtwork({
  character,
  gender,
  shoulderW,
  cheekRx,
  skirtW,
  extendInnerArm
}: {
  character: GroomCharacter | BrideCharacter;
  gender: 'male' | 'female';
  shoulderW: number;
  cheekRx: number;
  skirtW: number;
  extendInnerArm: boolean;
}) {
  if (gender === 'male') {
    const groom = character as GroomCharacter;
    const suit = groom.suit || '#1f232b';
    const lapel = groom.suitLapel || '#2b303a';

    return (
      <g>
        <path
          d={groom.hairStyle === 'curly' ? 'M-36 -110 C-40 -138, -26 -152, 0 -152 C26 -152, 40 -138, 36 -110 Z' : 'M-32 -106 C-34 -136, -22 -150, 1 -150 C24 -150, 35 -136, 32 -106 Z'}
          fill={groom.hair}
        />
        <ellipse cx={-cheekRx - 2} cy="-98" rx="6" ry="9" fill={groom.skin} />
        <ellipse cx={cheekRx + 2} cy="-98" rx="6" ry="9" fill={groom.skin} />
        <rect x="-11" y="-68" width="22" height="24" rx="7" fill={groom.skinShade} />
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
        {[-24, -10, 4, 18].map((by) => <circle key={by} cx="0" cy={by} r="2.2" fill="#cbd5e1" />)}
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

        <path d={`M${-cheekRx} -112 C${-cheekRx} -132, -14 -138, 0 -138 C14 -138, ${cheekRx} -132, ${cheekRx} -112 L${cheekRx - 2} -86 C${cheekRx - 2} -66, 12 -60, 0 -60 C-12 -60, ${-cheekRx + 2} -66, ${-cheekRx + 2} -86 Z`} fill={groom.skin} />
        {groom.beard === 'stubble' && (
          <path d={`M${-cheekRx + 3} -88 C${-cheekRx + 4} -66, ${cheekRx - 4} -66, ${cheekRx - 3} -88 C14 -80, -14 -80, ${-cheekRx + 3} -88 Z`} fill={groom.hair} opacity="0.22" />
        )}
        {groom.beard === 'full' && (
          <g>
            <path d={`M${-cheekRx + 1} -98 C${-cheekRx - 2} -76, -16 -58, 0 -58 C16 -58, ${cheekRx + 2} -76, ${cheekRx - 1} -98 C${cheekRx - 4} -85, 13 -86, 0 -87 C-13 -86, ${-cheekRx + 4} -85, ${-cheekRx + 1} -98 Z`} fill="#352116" />
            <ellipse cx="0" cy="-76" rx="12" ry="7" fill={groom.skin} />
          </g>
        )}

        <path d="M-17 -109 Q-11 -114 -5 -110" stroke={groom.hair} strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M5 -110 Q11 -114 17 -109" stroke={groom.hair} strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <circle cx="-11" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
        <circle cx="11" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
        <path d="M0 -99 Q4 -92 -1 -89" stroke={groom.skinShade} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d={groom.beard === 'full' ? 'M-7 -77 Q0 -72 7 -77' : 'M-8 -79 Q0 -73 8 -79'} stroke={groom.beard === 'full' ? groom.skinShade : '#9a5b47'} strokeWidth="2.1" strokeLinecap="round" fill="none" />

        {groom.hairStyle === 'curly' ? (
          <>
            <circle cx="-18" cy="-136" r="13" fill={groom.hair} />
            <circle cx="0" cy="-142" r="15" fill={groom.hair} />
            <circle cx="18" cy="-136" r="13" fill={groom.hair} />
          </>
        ) : (
          <path d="M-30 -110 C-32 -134, -24 -144, -10 -148 C4 -152, 22 -152, 32 -140 C35 -132, 33 -120, 30 -110 C25 -125, 16 -130, 0 -131 C-13 -131, -24 -126, -30 -110 Z" fill={groom.hair} />
        )}
        <path d="M-20 -135 C-10 -143, 6 -145, 18 -143" stroke={groom.hairHighlight} strokeWidth="2.1" strokeLinecap="round" fill="none" />
      </g>
    );
  }

  const bride = character as BrideCharacter;
  return (
    <g>
      {bride.hairStyle === 'updo' ? (
        <circle cx="0" cy="-146" r="15" fill={bride.hair} />
      ) : bride.hairStyle === 'curly_full' ? (
        <path d="M-34 -108 C-44 -86, -42 -48, -28 -36 L28 -36 C42 -48, 44 -86, 34 -108 C28 -140, -28 -140, -34 -108 Z" fill={bride.hair} />
      ) : (
        <path d={bride.hairStyle === 'shoulder_wavy' ? 'M-31 -110 C-36 -84, -38 -60, -28 -48 L28 -48 C38 -60, 36 -84, 31 -110 C26 -138, -26 -138, -31 -110 Z' : 'M-31 -112 C-38 -76, -42 -34, -34 -6 C-26 -2, -14 -8, 0 -8 C14 -8, 26 -2, 34 -6 C42 -34, 38 -76, 31 -112 C26 -142, -26 -142, -31 -112 Z'} fill={bride.hair} />
      )}
      <ellipse cx={-cheekRx} cy="-98" rx="5.5" ry="8" fill={bride.skin} />
      <ellipse cx={cheekRx} cy="-98" rx="5.5" ry="8" fill={bride.skin} />
      <rect x="-9" y="-68" width="18" height="22" rx="7" fill={bride.skinShade} />
      <path d="M-24 -38 C-38 -16, -34 10, -16 24" stroke={bride.skin} strokeWidth="12" strokeLinecap="round" fill="none" />
      {extendInnerArm ? (
        <g>
          <path d="M24 -38 L48 22" stroke={bride.skin} strokeWidth="12" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="24" r="6.5" fill={bride.skin} />
        </g>
      ) : (
        <path d="M24 -38 C38 -16, 34 10, 16 24" stroke={bride.skin} strokeWidth="12" strokeLinecap="round" fill="none" />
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
        {[{ cx: -10, cy: 14 }, { cx: 10, cy: 14 }, { cx: -14, cy: 25 }, { cx: 14, cy: 25 }, { cx: 0, cy: 20 }].map((rose, i) => (
          <g key={i}>
            <circle cx={rose.cx} cy={rose.cy} r="8.2" fill={bride.bouquetColor} />
            <path d={`M${rose.cx - 3.5} ${rose.cy} C${rose.cx - 2.5} ${rose.cy - 4.5}, ${rose.cx + 3.5} ${rose.cy - 4.5}, ${rose.cx + 3.5} ${rose.cy}`} stroke={bride.bouquetDark} strokeWidth="1.5" strokeLinecap="round" fill="none" />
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
          <circle cx="-14" cy="-93" r="1.1" /><circle cx="-10" cy="-91" r="1.1" />
          <circle cx="10" cy="-91" r="1.1" /><circle cx="14" cy="-93" r="1.1" />
        </g>
      )}
      <path d="M-16 -108 Q-10 -113 -4 -109" stroke={bride.hair} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M4 -109 Q10 -113 16 -108" stroke={bride.hair} strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="-10" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
      <circle cx="10" cy="-101" r="3.2" fill="#1e293b" className="vs-eye" />
      <path d="M0 -99 Q3 -92 -1 -89" stroke={bride.skinShade} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M-8 -81 Q0 -75 8 -81" stroke="#ec4899" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path d="M-30 -104 C-30 -132, -16 -138, 0 -138 C16 -138, 30 -132, 30 -104 C22 -118, 11 -126, 0 -130 C-11 -126, -22 -118, -30 -104 Z" fill={bride.hair} />
      <path d="M-30 -108 C-36 -78, -36 -46, -31 -18" stroke={bride.hairHighlight} strokeWidth="2.1" strokeLinecap="round" fill="none" />
      <path d="M30 -108 C36 -78, 36 -46, 31 -18" stroke={bride.hairHighlight} strokeWidth="2.1" strokeLinecap="round" fill="none" />
    </g>
  );
}