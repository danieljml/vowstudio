import React from 'react';
import { SCENARIOS } from '../../../data/scenarios';
import SceneCard from '../SceneCard/SceneCard';
import type { BrideCharacter, GroomCharacter } from '../../../types/character';
import type { AnimationPose, ScenarioId } from '../../../types/scenario';

interface SceneGalleryProps {
  selectedId: ScenarioId;
  groom: GroomCharacter;
  bride: BrideCharacter;
  pose?: AnimationPose;
  onSelect: (id: ScenarioId) => void;
}

export default function SceneGallery({ selectedId, groom, bride, pose, onSelect }: SceneGalleryProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-base font-bold text-[#111827]">3. Escenario</h3>
      <div className="grid grid-cols-2 gap-2.5">
        {SCENARIOS.map((sc) => (
          <SceneCard key={sc.id} scenario={sc} groom={groom} bride={bride} pose={pose} selected={selectedId === sc.id} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}