import type { BrideCharacter, GroomCharacter } from '../../../types/character'
import FlatVectorCharacter from '../WeddingCanvas/FlatVectorCharacter'
import type { BrideAppearanceProps, BrideDressStyle, GroomAppearanceProps } from '../WeddingCanvas/characters/types'
import { BrideHairIcon, DressStyleIcon, GroomHairIcon } from './CustomizerIcons'
import {
  BEARD_OPTIONS,
  BRIDE_BUILD_OPTIONS,
  BRIDE_HAIR_OPTIONS,
  DRESS_COLORS,
  DRESS_STYLES,
  GROOM_BUILD_OPTIONS,
  GROOM_HAIR_OPTIONS,
  HAIR_COLORS,
  HEIGHT_LIMITS,
  SKIN_TONES,
  SUIT_COLORS,
  TIE_OPTIONS,
} from './options'

export type BridePreset = BrideCharacter & { id: string; name: string }
export type GroomPreset = GroomCharacter & { id: string; name: string }

const ACTIVE_RING = 'ring-2 ring-[#c81e52] ring-offset-2'

type CharacterControlsPanelProps =
  | {
      role: 'bride'
      presets: BridePreset[]
      activePreset: BridePreset
      overrides: BrideAppearanceProps
      showBodyControls?: boolean
      onSelectPreset: (preset: BridePreset) => void
      onChangeOverrides: (patch: Partial<BrideAppearanceProps>) => void
    }
  | {
      role: 'groom'
      presets: GroomPreset[]
      activePreset: GroomPreset
      overrides: GroomAppearanceProps
      showBodyControls?: boolean
      onSelectPreset: (preset: GroomPreset) => void
      onChangeOverrides: (patch: Partial<GroomAppearanceProps>) => void
    }

function getPresetHeight(preset: object, fallback: number): number {
  if ('heightCm' in preset && typeof preset.heightCm === 'number') {
    return preset.heightCm
  }
  return fallback
}

export function CharacterControlsPanel(props: CharacterControlsPanelProps) {
  const { role, presets, activePreset, showBodyControls = false } = props

  const currentHair = props.overrides.hairStyle ?? activePreset.hairStyle ?? (role === 'bride' ? 'straight' : 'classic')
  const currentHairColor = props.overrides.hairColor ?? activePreset.hair
  const currentSkin = props.overrides.skinColor ?? activePreset.skin
  const currentBuild = props.overrides.build ?? activePreset.build ?? 'regular'
  const heightLimits = HEIGHT_LIMITS[role]
  const currentHeight = props.overrides.heightCm ?? getPresetHeight(activePreset, heightLimits.defaultCm)

  const patchCommon = (patch: {
    hairStyle?: string
    hairColor?: string
    skinColor?: string
    build?: typeof currentBuild
    heightCm?: number
  }) => {
    if (props.role === 'bride') {
      props.onChangeOverrides(patch)
    } else {
      props.onChangeOverrides(patch)
    }
  }

  return (
    <div className="space-y-5">
      {/* Base rápida */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-slate-800">Base rápida</p>
        <div className="grid grid-cols-7 gap-1">
          {presets.map(preset => {
            const isActive = preset.id === activePreset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  props.role === 'bride'
                    ? props.onSelectPreset(preset as BridePreset)
                    : props.onSelectPreset(preset as GroomPreset)
                }
                className="flex cursor-pointer flex-col items-center gap-1"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-slate-100 transition sm:h-10 sm:w-10 ${
                    isActive ? ACTIVE_RING : 'border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <FlatVectorCharacter
                    character={preset}
                    gender={role === 'bride' ? 'female' : 'male'}
                    portraitOnly
                    className="h-9 w-9"
                  />
                </span>
                <span
                  className={`max-w-full truncate text-[10px] ${
                    isActive ? 'font-semibold text-slate-900' : 'text-slate-500'
                  }`}
                >
                  {preset.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Peinado */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-slate-800">Peinado</p>
        <div className="grid grid-cols-4 gap-2">
          {(role === 'bride' ? BRIDE_HAIR_OPTIONS : GROOM_HAIR_OPTIONS).map(opt => {
            const isActive =
              currentHair === opt.id || (role === 'bride' && opt.id === 'straight' && currentHair === 'classic')
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  if (props.role === 'groom') {
                    props.onChangeOverrides({
                      hairStyle: opt.id,
                      ...('defaultBeard' in opt ? { beard: opt.defaultBeard } : {}),
                    })
                  } else {
                    props.onChangeOverrides({ hairStyle: opt.id })
                  }
                }}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-center transition ${
                  isActive
                    ? 'border-[#c81e52] bg-rose-50/60 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {role === 'bride' ? <BrideHairIcon variant={opt.id} /> : <GroomHairIcon variant={opt.id} />}
                <span className="text-[10px] font-medium leading-tight">{opt.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Color de cabello */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-slate-800">Color de cabello</p>
        <div className="flex flex-wrap items-center gap-2.5">
          {HAIR_COLORS.map(c => {
            const isActive = currentHairColor?.toLowerCase() === c.hex.toLowerCase()
            return (
              <button
                key={c.id}
                type="button"
                title={c.label}
                onClick={() => patchCommon({ hairColor: c.hex })}
                style={{ background: 'swatchBg' in c ? c.swatchBg : c.hex }}
                className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200/80 transition ${
                  isActive ? ACTIVE_RING : 'hover:scale-105'
                }`}
              />
            )
          })}
          <label
            title="Color personalizado"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-dashed border-slate-300 text-sm font-medium text-slate-500 transition hover:border-slate-400 hover:text-slate-700"
          >
            +
            <input
              type="color"
              className="sr-only"
              value={currentHairColor || (role === 'bride' ? '#3b2618' : '#2c221c')}
              onChange={e => patchCommon({ hairColor: e.target.value })}
            />
          </label>
        </div>
      </div>

      {/* Tono de piel */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-slate-800">Tono de piel</p>
        <div className="flex flex-wrap items-center gap-2.5">
          {SKIN_TONES.map(s => {
            const isActive = currentSkin?.toLowerCase() === s.hex.toLowerCase()
            return (
              <button
                key={s.id}
                type="button"
                title={s.label}
                onClick={() => patchCommon({ skinColor: s.hex })}
                style={{ backgroundColor: s.hex }}
                className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200/70 transition ${
                  isActive ? ACTIVE_RING : 'hover:scale-105'
                }`}
              />
            )
          })}
        </div>
      </div>

      {/* Específico de Novia: Vestido */}
      {props.role === 'bride' &&
        (() => {
          const currentDressStyle: BrideDressStyle = props.overrides.dressStyle ?? 'classic'
          const currentDressColor = props.overrides.dressColor ?? '#ffffff'
          return (
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-800">Vestido</p>
              <div className="grid grid-cols-3 gap-2">
                {DRESS_STYLES.map(style => {
                  const isActive = currentDressStyle === style.id
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => props.onChangeOverrides({ dressStyle: style.id })}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-medium transition ${
                        isActive
                          ? 'border-[#c81e52] bg-rose-50/60 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <DressStyleIcon style={style.id} />
                      <span>{style.label}</span>
                    </button>
                  )
                })}
              </div>
              <div className="mt-3 flex items-center gap-2.5">
                {DRESS_COLORS.map(c => {
                  const isActive = currentDressColor.toLowerCase() === c.hex.toLowerCase()
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.label}
                      onClick={() => props.onChangeOverrides({ dressColor: c.hex })}
                      style={{ backgroundColor: c.hex }}
                      className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200 transition ${
                        isActive ? ACTIVE_RING : 'hover:scale-105'
                      }`}
                    />
                  )
                })}
              </div>
            </div>
          )
        })()}

      {/* Específico de Novio: Barba + Traje */}
      {props.role === 'groom' &&
        (() => {
          const currentBeard = props.overrides.beard ?? props.activePreset.beard ?? 'none'
          const currentSuitColor = props.overrides.suitColor ?? props.activePreset.suit
          const currentTieType = props.overrides.tieType ?? props.activePreset.tieType ?? 'bowtie'
          return (
            <>
              <div>
                <p className="mb-2.5 text-xs font-semibold text-slate-800">Barba</p>
                <div className="flex flex-wrap gap-2">
                  {BEARD_OPTIONS.map(opt => {
                    const isActive = currentBeard === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => props.onChangeOverrides({ beard: opt.id })}
                        className={`cursor-pointer whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                          isActive
                            ? 'border-[#c81e52] bg-rose-50/60 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold text-slate-800">Traje</p>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {SUIT_COLORS.map(c => {
                      const isActive = currentSuitColor?.toLowerCase() === c.hex.toLowerCase()
                      return (
                        <button
                          key={c.id}
                          type="button"
                          title={c.label}
                          onClick={() => props.onChangeOverrides({ suitColor: c.hex })}
                          style={{ backgroundColor: c.hex }}
                          className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200/70 transition ${
                            isActive ? ACTIVE_RING : 'hover:scale-105'
                          }`}
                        />
                      )
                    })}
                  </div>
                  <div className="inline-flex rounded-full border border-slate-200 bg-slate-50/70 p-0.5">
                    {TIE_OPTIONS.map(opt => {
                      const isActive = currentTieType === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => props.onChangeOverrides({ tieType: opt.id })}
                          className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition ${
                            isActive
                              ? 'border border-[#c81e52]/60 bg-white text-slate-900 shadow-xs'
                              : 'border border-transparent text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </>
          )
        })()}

      {/* Complexión y altura (solo en el editor) */}
      {showBodyControls && (
        <div>
          <p className="mb-2.5 text-xs font-semibold text-slate-800">Complexión y altura</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(role === 'bride' ? BRIDE_BUILD_OPTIONS : GROOM_BUILD_OPTIONS).map(opt => {
                const isActive = currentBuild === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => patchCommon({ build: opt.id })}
                    className={`cursor-pointer whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition ${
                      isActive
                        ? 'border-[#c81e52] bg-rose-50/60 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
            <div className="grid items-center gap-2">
              <input
                type="range"
                min={heightLimits.min}
                max={heightLimits.max}
                step={1}
                value={currentHeight}
                aria-label="Altura en centímetros"
                onChange={e => patchCommon({ heightCm: Number(e.target.value) })}
                className="h-1.5 flex-1 cursor-pointer accent-[#c81e52]"
              />
              <span className="w-12 shrink-0 text-right text-xs font-medium tabular-nums text-slate-600">
                {currentHeight} cm
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
