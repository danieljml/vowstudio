import React from 'react';
import { BRIDES, GROOMS } from '../../../data/characters';
import CharacterCard from '../CharacterCard/CharacterCard';

interface CharacterGalleryProps {
  groomId: string;
  brideId: string;
  onSelectGroom: (id: string) => void;
  onSelectBride: (id: string) => void;
}

export default function CharacterGallery({ groomId, brideId, onSelectGroom, onSelectBride }: CharacterGalleryProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-bold text-[#111827]">2. Personajes</h3>
      <div>
        <p className="mb-2 text-xs font-bold uppercase text-[#6B7280]">Novio (7)</p>
        <div className="grid grid-cols-3 gap-2">
          {GROOMS.map((g) => (
            <CharacterCard key={g.id} character={g} gender="male" selected={groomId === g.id} onSelect={onSelectGroom} />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase text-[#6B7280]">Novia (7)</p>
        <div className="grid grid-cols-3 gap-2">
          {BRIDES.map((b) => (
            <CharacterCard key={b.id} character={b} gender="female" selected={brideId === b.id} onSelect={onSelectBride} />
          ))}
        </div>
      </div>
    </div>
  );
}