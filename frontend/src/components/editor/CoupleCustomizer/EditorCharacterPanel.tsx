import { useState, type ReactNode } from 'react'
import type { BrideAppearanceProps, GroomAppearanceProps } from '../WeddingCanvas/characters/types'
import {
  CharacterControlsPanel,
  type BridePreset,
  type GroomPreset,
} from './CharacterControlsPanel'
import { BrideBadgeIcon, GroomBadgeIcon, ShuffleIcon } from './CustomizerIcons'
import { createRandomOverrides, pickRandom } from './options'

interface EditorCharacterPanelProps {
  brides: BridePreset[]
  grooms: GroomPreset[]
  brideId: string
  groomId: string
  brideOverrides: BrideAppearanceProps
  groomOverrides: GroomAppearanceProps
  onUpdateBride: (bride: BridePreset, overrides: BrideAppearanceProps) => void
  onUpdateGroom: (groom: GroomPreset, overrides: GroomAppearanceProps) => void
  onRandomize?: (payload: {
    bride: BridePreset
    groom: GroomPreset
    brideOverrides: BrideAppearanceProps
    groomOverrides: GroomAppearanceProps
  }) => void
  footer?: ReactNode
  embedded?: boolean
}

export default function EditorCharacterPanel({
  brides,
  grooms,
  brideId,
  groomId,
  brideOverrides,
  groomOverrides,
  onUpdateBride,
  onUpdateGroom,
  onRandomize,
  footer,
  embedded = false,
}: EditorCharacterPanelProps) {
  const [activeTab, setActiveTab] = useState<'bride' | 'groom'>('bride')

  const activeBride = brides.find((b) => b.id === brideId) ?? brides[0]
  const activeGroom = grooms.find((g) => g.id === groomId) ?? grooms[0]

  if (!activeBride || !activeGroom) return null

  const handleRandomize = () => {
    const nextBride = pickRandom(brides)
    const nextGroom = pickRandom(grooms)
    const { brideOverrides: nextBrideOverrides, groomOverrides: nextGroomOverrides } =
      createRandomOverrides(true)

    if (onRandomize) {
      onRandomize({
        bride: nextBride,
        groom: nextGroom,
        brideOverrides: nextBrideOverrides,
        groomOverrides: nextGroomOverrides,
      })
    } else {
      onUpdateBride(nextBride, nextBrideOverrides)
      onUpdateGroom(nextGroom, nextGroomOverrides)
    }
  }

  return (
    <div
      className={
        embedded
          ? 'flex flex-col'
          : 'flex flex-col rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6'
      }
    >
      {/* Cabecera */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">2. Personajes</h2>
        <button
          type="button"
          onClick={handleRandomize}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <ShuffleIcon />
          <span>Aleatorio</span>
        </button>
      </div>

      {/* Pestañas Novia / Novio */}
      <div
        role="tablist"
        aria-label="Seleccionar personaje a personalizar"
        className="mb-5 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'bride'}
          onClick={() => setActiveTab('bride')}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
            activeTab === 'bride'
              ? 'border-[#c81e52]/40 bg-white text-slate-900 shadow-xs'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BrideBadgeIcon />
          <span className="truncate">Novia · {activeBride.name}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'groom'}
          onClick={() => setActiveTab('groom')}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
            activeTab === 'groom'
              ? 'border-[#c81e52]/40 bg-white text-slate-900 shadow-xs'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <GroomBadgeIcon />
          <span className="truncate">Novio · {activeGroom.name}</span>
        </button>
      </div>

      {/* Controles del personaje activo */}
      <div className="flex-1">
        {activeTab === 'bride' ? (
          <CharacterControlsPanel
            role="bride"
            presets={brides}
            activePreset={activeBride}
            overrides={brideOverrides}
            showBodyControls
            onSelectPreset={(preset) =>
              onUpdateBride(preset, {
                dressStyle: brideOverrides.dressStyle ?? 'classic',
                dressColor: brideOverrides.dressColor ?? '#ffffff',
              })
            }
            onChangeOverrides={(patch) =>
              onUpdateBride(activeBride, { ...brideOverrides, ...patch })
            }
          />
        ) : (
          <CharacterControlsPanel
            role="groom"
            presets={grooms}
            activePreset={activeGroom}
            overrides={groomOverrides}
            showBodyControls
            onSelectPreset={(preset) => onUpdateGroom(preset, {})}
            onChangeOverrides={(patch) =>
              onUpdateGroom(activeGroom, { ...groomOverrides, ...patch })
            }
          />
        )}
      </div>

      {/* Pie (< Anterior / Siguiente >) */}
      {footer && (
        <div className="mt-6 border-t border-slate-100 pt-4">{footer}</div>
      )}
    </div>
  )
}
