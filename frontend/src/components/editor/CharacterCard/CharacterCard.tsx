import React from 'react';
import FlatVectorCharacter from '../WeddingCanvas/FlatVectorCharacter';
import type { BrideCharacter, GroomCharacter } from '../../../types/character';

interface CharacterCardProps {
  character: GroomCharacter | BrideCharacter;
  gender: 'male' | 'female';
  selected: boolean;
  onSelect: (id: string) => void;
  showDesc?: boolean;
}

export default function CharacterCard({ character, gender, selected, onSelect, showDesc = false }: CharacterCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(character.id)}
      className={`rounded-2xl border p-2 text-center transition ${selected ? 'border-[#E11D48] bg-rose-50 ring-2 ring-rose-100' : 'border-slate-200 bg-[#F8F9FA] hover:bg-white'}`}
    >
      <FlatVectorCharacter character={character} gender={gender} portraitOnly className="mx-auto h-12 w-12" />
      <span className="mt-1 block text-xs font-bold text-[#111827]">{character.name}</span>
      {showDesc && <span className="block text-[10px] text-[#6B7280]">{character.desc}</span>}
    </button>
  );
}