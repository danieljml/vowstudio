import FlatVectorScene from '../WeddingCanvas/FlatVectorScene'
import type { BrideCharacter, GroomCharacter } from '../../../types/character'
import type { AnimationPose, Scenario, ScenarioId } from '../../../types/scenario'
import type { BrideAppearanceProps, GroomAppearanceProps } from '../WeddingCanvas/characters/types'

interface SceneCardProps {
  scenario: Scenario
  groom: GroomCharacter
  bride: BrideCharacter
  pose?: AnimationPose
  selected: boolean
  onSelect: (id: ScenarioId) => void
  groomOverrides?: GroomAppearanceProps
  brideOverrides?: BrideAppearanceProps
}

export default function SceneCard({
  scenario,
  groom,
  bride,
  pose = 'holding_hands',
  selected,
  onSelect,
}: SceneCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(scenario.id)}
      className={`overflow-hidden rounded-2xl border text-left transition ${selected ? 'border-[#E11D48] ring-2 ring-rose-100' : 'border-slate-200 hover:border-slate-300'}`}
    >
      <div className="aspect-video w-full overflow-hidden">
        <FlatVectorScene scenarioId={scenario.id} groom={groom} bride={bride} pose={pose} showHearts={false} />
      </div>
      <div className="p-2 text-[11px] font-bold text-[#111827]">{scenario.name}</div>
    </button>
  )
}
