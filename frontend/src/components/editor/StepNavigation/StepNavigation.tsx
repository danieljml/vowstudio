import React from 'react';
import { SaveIcon } from '../../common/Icons/Icons';

const STEPS = [
  { id: 1, label: '1. Información' },
  { id: 2, label: '2. Personajes' },
  { id: 3, label: '3. Escenario' },
  { id: 4, label: '4. Animación y estilo' },
  { id: 5, label: '5. Vista previa' }
];

interface StepNavigationProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  savedNotice: boolean;
}

export default function StepNavigation({ currentStep, onSelectStep, savedNotice }: StepNavigationProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 overflow-x-auto pb-1 vs-no-scrollbar">
        {STEPS.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => onSelectStep(st.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${currentStep === st.id ? 'border-[#E11D48] bg-[#E11D48] text-white shadow-sm' : 'border-slate-200 bg-white text-[#6B7280] hover:bg-slate-50'}`}
          >
            {st.label}
          </button>
        ))}
      </div>
      <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${savedNotice ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-[#6B7280]'}`}>
        <SaveIcon className="h-3.5 w-3.5" />
        <span>Guardado automático</span>
      </div>
    </div>
  );
}