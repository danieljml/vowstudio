import FlatVectorScene from './FlatVectorScene';
import { ANIMATION_MODES } from '../../../data/scenarios';
import type { BrideCharacter, GroomCharacter } from '../../../types/character';
import type { AnimationPose, ScenarioId } from '../../../types/scenario';
import type { BrideAppearanceProps, GroomAppearanceProps } from './characters/types';
import { HeartIcon, SmartphoneIcon } from '../../common/Icons/Icons';

interface WeddingCanvasProps {
  title: string;
  subtitle: string;
  scenarioId: ScenarioId;
  groom: GroomCharacter;
  bride: BrideCharacter;
  groomOverrides?: GroomAppearanceProps;
  brideOverrides?: BrideAppearanceProps;
  pose: AnimationPose;
  showHearts: boolean;
  onPoseChange: (pose: AnimationPose) => void;
  onToggleHearts: () => void;
  onOpenMobilePreview: () => void;
}

export default function WeddingCanvas({
  title,
  subtitle,
  scenarioId,
  groom,
  bride,
  groomOverrides,
  brideOverrides,
  pose,
  showHearts,
  onPoseChange,
  onToggleHearts,
  onOpenMobilePreview
}: WeddingCanvasProps) {
  return (
    <div className="sticky top-20 rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-[#111827]">{title}</h2>
          <p className="text-xs text-[#6B7280]">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onOpenMobilePreview}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-[#111827] hover:bg-slate-50"
        >
          <SmartphoneIcon className="h-3.5 w-3.5 text-[#E11D48]" />
          Vista móvil
        </button>
      </div>

      <div className="aspect-video w-full overflow-hidden rounded-[20px] shadow-inner">
        <FlatVectorScene
          scenarioId={scenarioId}
          groom={groom}
          bride={bride}
          groomOverrides={groomOverrides}
          brideOverrides={brideOverrides}
          pose={pose}
          showHearts={showHearts}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/60 bg-[#F8F9FA] p-2.5">
        <div className="flex flex-wrap gap-1">
          {ANIMATION_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onPoseChange(m.id)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${pose === m.id ? 'bg-[#111827] text-white' : 'bg-white text-[#6B7280] hover:text-[#111827]'}`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onToggleHearts}
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${showHearts ? 'bg-rose-100 text-[#E11D48]' : 'bg-white text-[#6B7280]'}`}
        >
          <HeartIcon className={`h-3.5 w-3.5 ${showHearts ? 'fill-current' : ''}`} />
          Corazones
        </button>
      </div>
    </div>
  );
}