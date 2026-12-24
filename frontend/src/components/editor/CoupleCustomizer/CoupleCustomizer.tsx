import { useState } from 'react'
import type { BrideCharacter, GroomCharacter } from '../../../types/character'
import FlatVectorCharacter from '../WeddingCanvas/FlatVectorCharacter'
import type {
  BrideAppearanceProps,
  BrideDressStyle,
  GroomAppearanceProps,
} from '../WeddingCanvas/characters/types'
import { CouplePreviewScene } from './CouplePreviewScene'
import {
  BrideBadgeIcon,
  BrideHairIcon,
  DressStyleIcon,
  GroomBadgeIcon,
  GroomHairIcon,
  ShuffleIcon,
} from './CustomizerIcons'
import {
  BRIDE_HAIR_OPTIONS,
  DRESS_COLORS,
  DRESS_STYLES,
  GROOM_HAIR_OPTIONS,
  HAIR_COLORS,
  SKIN_TONES,
  SUIT_COLORS,
  TIE_OPTIONS,
} from './options'

export type BridePreset = BrideCharacter & { id: string; name: string }
export type GroomPreset = GroomCharacter & { id: string; name: string }

export interface CoupleChangePayload {
  bride: BridePreset
  groom: GroomPreset
  brideOverrides: BrideAppearanceProps
  groomOverrides: GroomAppearanceProps
}

interface CoupleCustomizerProps {
  brides: BridePreset[]
  grooms: GroomPreset[]
  initialBrideId?: string
  initialGroomId?: string
  onChange?: (payload: CoupleChangePayload) => void
  onUseCouple?: (payload: CoupleChangePayload) => void
}

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

const ACTIVE_RING = 'ring-2 ring-[#c81e52] ring-offset-2'

export default function CoupleCustomizer({
  brides,
  grooms,
  initialBrideId,
  initialGroomId,
  onChange,
  onUseCouple,
}: CoupleCustomizerProps) {
  const [brideId, setBrideId] = useState(initialBrideId || brides[0]?.id || '')
  const [groomId, setGroomId] = useState(initialGroomId || grooms[0]?.id || '')
  const [brideOverrides, setBrideOverrides] = useState<BrideAppearanceProps>({
    dressStyle: 'classic',
    dressColor: '#ffffff',
  })
  const [groomOverrides, setGroomOverrides] = useState<GroomAppearanceProps>({})

  const activeBride = brides.find((b) => b.id === brideId) ?? brides[0]
  const activeGroom = grooms.find((g) => g.id === groomId) ?? grooms[0]

  if (!activeBride || !activeGroom) return null

  const currentBrideHair = brideOverrides.hairStyle ?? activeBride.hairStyle ?? 'straight'
  const currentBrideHairColor = brideOverrides.hairColor ?? activeBride.hair
  const currentBrideSkin = brideOverrides.skinColor ?? activeBride.skin
  const currentDressStyle: BrideDressStyle = brideOverrides.dressStyle ?? 'classic'
  const currentDressColor = brideOverrides.dressColor ?? '#ffffff'

  const currentGroomHair = groomOverrides.hairStyle ?? activeGroom.hairStyle ?? 'classic'
  const currentGroomHairColor = groomOverrides.hairColor ?? activeGroom.hair
  const currentGroomSkin = groomOverrides.skinColor ?? activeGroom.skin
  const currentSuitColor = groomOverrides.suitColor ?? activeGroom.suit
  const currentTieType = groomOverrides.tieType ?? activeGroom.tieType ?? 'bowtie'

  const updateBrideOverrides = (patch: Partial<BrideAppearanceProps>) => {
    const next = { ...brideOverrides, ...patch }
    setBrideOverrides(next)
    onChange?.({ bride: activeBride, groom: activeGroom, brideOverrides: next, groomOverrides })
  }

  const updateGroomOverrides = (patch: Partial<GroomAppearanceProps>) => {
    const next = { ...groomOverrides, ...patch }
    setGroomOverrides(next)
    onChange?.({ bride: activeBride, groom: activeGroom, brideOverrides, groomOverrides: next })
  }

  const selectBridePreset = (id: string) => {
    const nextBride = brides.find((b) => b.id === id) ?? activeBride
    const nextOverrides: BrideAppearanceProps = {
      dressStyle: brideOverrides.dressStyle ?? 'classic',
      dressColor: brideOverrides.dressColor ?? '#ffffff',
    }
    setBrideId(nextBride.id)
    setBrideOverrides(nextOverrides)
    onChange?.({ bride: nextBride, groom: activeGroom, brideOverrides: nextOverrides, groomOverrides })
  }

  const selectGroomPreset = (id: string) => {
    const nextGroom = grooms.find((g) => g.id === id) ?? activeGroom
    const nextOverrides: GroomAppearanceProps = {}
    setGroomId(nextGroom.id)
    setGroomOverrides(nextOverrides)
    onChange?.({ bride: activeBride, groom: nextGroom, brideOverrides, groomOverrides: nextOverrides })
  }

  const randomize = () => {
    const nextBride = pickRandom(brides)
    const nextGroom = pickRandom(grooms)
    const nextBrideOverrides: BrideAppearanceProps = {
      hairStyle: pickRandom(BRIDE_HAIR_OPTIONS).id,
      hairColor: pickRandom(HAIR_COLORS).hex,
      skinColor: pickRandom(SKIN_TONES).hex,
      dressStyle: pickRandom(DRESS_STYLES).id,
      dressColor: pickRandom(DRESS_COLORS).hex,
    }
    const randomHair = pickRandom(GROOM_HAIR_OPTIONS)
    const nextGroomOverrides: GroomAppearanceProps = {
      hairStyle: randomHair.id,
      beard: randomHair.id === 'classic' ? 'full' : pickRandom(['none', 'stubble', 'mustache', 'full'] as const),
      hairColor: pickRandom(HAIR_COLORS).hex,
      skinColor: pickRandom(SKIN_TONES).hex,
      suitColor: pickRandom(SUIT_COLORS).hex,
      tieType: pickRandom(TIE_OPTIONS).id,
    }

    setBrideId(nextBride.id)
    setGroomId(nextGroom.id)
    setBrideOverrides(nextBrideOverrides)
    setGroomOverrides(nextGroomOverrides)
    onChange?.({
      bride: nextBride,
      groom: nextGroom,
      brideOverrides: nextBrideOverrides,
      groomOverrides: nextGroomOverrides,
    })
  }

  const dressLabel = DRESS_STYLES.find((s) => s.id === currentDressStyle)?.label ?? 'Clásico'
  const groomStyleLabel =
    currentGroomHair === 'classic'
      ? 'Moderno'
      : currentGroomHair === 'quiff'
        ? 'Elegante'
        : currentGroomHair === 'wavy'
          ? 'Romántico'
          : 'Minimalista'

  return (
    <section className="mx-auto w-full max-w-6xl rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
      <header className="mb-6 text-center sm:mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Personaliza los personajes en vivo
        </h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Prueba estilos, colores y rasgos en tiempo real antes de ir al editor
        </p>
      </header>

      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1fr_minmax(320px,360px)_1fr]">
        {/* Columna izquierda: Novia */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
            <BrideBadgeIcon />
            <h3 className="text-sm font-semibold text-slate-900">Novia · {activeBride.name}</h3>
          </div>

          <div className="space-y-5">
            {/* Base rápida */}
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-800">Base rápida</p>
              <div className="grid grid-cols-7 gap-1">
                {brides.map((preset) => {
                  const isActive = preset.id === activeBride.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectBridePreset(preset.id)}
                      className="flex cursor-pointer flex-col items-center gap-1"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-slate-100 transition sm:h-10 sm:w-10 ${
                          isActive ? ACTIVE_RING : 'border border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <FlatVectorCharacter character={preset} gender="female" portraitOnly className="h-9 w-9" />
                      </span>
                      <span className={`truncate text-[10px] ${isActive ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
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
                {BRIDE_HAIR_OPTIONS.map((opt) => {
                  const isActive = currentBrideHair === opt.id || (opt.id === 'straight' && currentBrideHair === 'classic')
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateBrideOverrides({ hairStyle: opt.id })}
                      className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-center transition ${
                        isActive
                          ? 'border-[#c81e52] bg-rose-50/60 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <BrideHairIcon variant={opt.id} />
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
                {HAIR_COLORS.map((c) => {
                  const isActive = currentBrideHairColor?.toLowerCase() === c.hex.toLowerCase()
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.label}
                      onClick={() => updateBrideOverrides({ hairColor: c.hex })}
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
                    value={currentBrideHairColor}
                    onChange={(e) => updateBrideOverrides({ hairColor: e.target.value })}
                  />
                </label>
              </div>
            </div>

            {/* Tono de piel */}
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-800">Tono de piel</p>
              <div className="flex flex-wrap items-center gap-2.5">
                {SKIN_TONES.map((s) => {
                  const isActive = currentBrideSkin?.toLowerCase() === s.hex.toLowerCase()
                  return (
                    <button
                      key={s.id}
                      type="button"
                      title={s.label}
                      onClick={() => updateBrideOverrides({ skinColor: s.hex })}
                      style={{ backgroundColor: s.hex }}
                      className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200/70 transition ${
                        isActive ? ACTIVE_RING : 'hover:scale-105'
                      }`}
                    />
                  )
                })}
              </div>
            </div>

            {/* Vestido */}
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-800">Vestido</p>
              <div className="grid grid-cols-3 gap-2">
                {DRESS_STYLES.map((style) => {
                  const isActive = currentDressStyle === style.id
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => updateBrideOverrides({ dressStyle: style.id })}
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
                {DRESS_COLORS.map((c) => {
                  const isActive = currentDressColor.toLowerCase() === c.hex.toLowerCase()
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.label}
                      onClick={() => updateBrideOverrides({ dressColor: c.hex })}
                      style={{ backgroundColor: c.hex }}
                      className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200 transition ${
                        isActive ? ACTIVE_RING : 'hover:scale-105'
                      }`}
                    />
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Columna central: Vista previa */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-5">
          <CouplePreviewScene
            bride={activeBride}
            brideOverrides={brideOverrides}
            groom={activeGroom}
            groomOverrides={groomOverrides}
          />

          <div className="mt-5 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              {activeBride.name} y {activeGroom.name}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Estilo {dressLabel} &amp; {groomStyleLabel}
            </p>
          </div>

          <div className="mt-5 flex w-full flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                onUseCouple?.({
                  bride: activeBride,
                  groom: activeGroom,
                  brideOverrides,
                  groomOverrides,
                })
              }
              className="w-full cursor-pointer rounded-full bg-[#e11d58] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#c8184d]"
            >
              Usar esta pareja en el Editor →
            </button>
            <button
              type="button"
              onClick={randomize}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <ShuffleIcon />
              <span>Aleatorio</span>
            </button>
          </div>
        </div>

        {/* Columna derecha: Novio */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
            <GroomBadgeIcon />
            <h3 className="text-sm font-semibold text-slate-900">Novio · {activeGroom.name}</h3>
          </div>

          <div className="space-y-5">
            {/* Base rápida */}
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-800">Base rápida</p>
              <div className="grid grid-cols-7 gap-1">
                {grooms.map((preset) => {
                  const isActive = preset.id === activeGroom.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectGroomPreset(preset.id)}
                      className="flex cursor-pointer flex-col items-center gap-1"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-slate-100 transition sm:h-10 sm:w-10 ${
                          isActive ? ACTIVE_RING : 'border border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <FlatVectorCharacter character={preset} gender="male" portraitOnly className="h-9 w-9" />
                      </span>
                      <span className={`truncate text-[10px] ${isActive ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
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
                {GROOM_HAIR_OPTIONS.map((opt) => {
                  const isActive = currentGroomHair === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateGroomOverrides({
                          hairStyle: opt.id,
                          ...('defaultBeard' in opt ? { beard: opt.defaultBeard } : {}),
                        })
                      }
                      className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-center transition ${
                        isActive
                          ? 'border-[#c81e52] bg-rose-50/60 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <GroomHairIcon variant={opt.id} />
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
                {HAIR_COLORS.map((c) => {
                  const isActive = currentGroomHairColor?.toLowerCase() === c.hex.toLowerCase()
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.label}
                      onClick={() => updateGroomOverrides({ hairColor: c.hex })}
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
                    value={currentGroomHairColor}
                    onChange={(e) => updateGroomOverrides({ hairColor: e.target.value })}
                  />
                </label>
              </div>
            </div>

            {/* Tono de piel */}
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-800">Tono de piel</p>
              <div className="flex flex-wrap items-center gap-2.5">
                {SKIN_TONES.map((s) => {
                  const isActive = currentGroomSkin?.toLowerCase() === s.hex.toLowerCase()
                  return (
                    <button
                      key={s.id}
                      type="button"
                      title={s.label}
                      onClick={() => updateGroomOverrides({ skinColor: s.hex })}
                      style={{ backgroundColor: s.hex }}
                      className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200/70 transition ${
                        isActive ? ACTIVE_RING : 'hover:scale-105'
                      }`}
                    />
                  )
                })}
              </div>
            </div>

            {/* Traje */}
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-800">Traje</p>
              <div className="flex flex-wrap items-center gap-2.5">
                {SUIT_COLORS.map((c) => {
                  const isActive = currentSuitColor?.toLowerCase() === c.hex.toLowerCase()
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.label}
                      onClick={() => updateGroomOverrides({ suitColor: c.hex })}
                      style={{ backgroundColor: c.hex }}
                      className={`h-7 w-7 cursor-pointer rounded-full border border-slate-200/70 transition ${
                        isActive ? ACTIVE_RING : 'hover:scale-105'
                      }`}
                    />
                  )
                })}
              </div>
              <div className="mt-3 inline-flex rounded-full border border-slate-200 bg-slate-50/70 p-0.5">
                {TIE_OPTIONS.map((opt) => {
                  const isActive = currentTieType === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateGroomOverrides({ tieType: opt.id })}
                      className={`cursor-pointer rounded-full px-4 py-1 text-xs font-medium transition ${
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
        </div>
      </div>
    </section>
  )
}