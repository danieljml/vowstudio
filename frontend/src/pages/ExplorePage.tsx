import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BRIDES, GROOMS } from '../data/characters';
import { EXPLORE_PINS } from '../data/explorePins';
import { useInvitation } from '../context/InvitationContext';
import { useAuth } from '../context/AuthContext';
import FlatVectorScene from '../components/editor/WeddingCanvas/FlatVectorScene';
import type { ExplorePin } from '../types/scenario';
import { EyeIcon, SearchIcon, XIcon } from '../components/common/Icons/Icons';

export default function ExplorePage() {
  const { weddingData, updateField } = useInvitation();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todos');
  const [selectedPin, setSelectedPin] = useState<ExplorePin | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EXPLORE_PINS.filter((p) => {
      const catOk = category === 'Todos' || p.category === category;
      const qOk = !q || p.title.toLowerCase().includes(q) || p.couple.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [search, category]);

  const applyPin = (pin: ExplorePin) => {
    updateField('scenarioId', pin.scenarioId);
    updateField('groomId', pin.groomId);
    updateField('brideId', pin.brideId);
    updateField('accentColor', pin.accent);
    setSelectedPin(null);
    navigate(isLoggedIn ? '/editor' : '/login', { state: { from: '/editor' } });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827]">Explorar plantillas</h1>
          <p className="mt-1 text-sm text-[#6B7280]">Combinaciones reales listas para editar en VowStudio.</p>
        </div>
        <div className="relative w-full max-w-xs">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar plantillas..." className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs outline-none focus:border-[#E11D48]" />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {['Todos', 'Aire libre', 'Elegante', 'Romántico', 'Viaje'].map((cat) => (
          <button key={cat} type="button" onClick={() => setCategory(cat)} className={`rounded-full px-4 py-1.5 text-xs font-semibold ${category === cat ? 'bg-[#111827] text-white' : 'border border-slate-200 bg-white text-[#6B7280]'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filtered.map((pin) => {
          const g = GROOMS.find((x) => x.id === pin.groomId) || GROOMS[2];
          const b = BRIDES.find((x) => x.id === pin.brideId) || BRIDES[2];
          return (
            <article key={pin.id} onClick={() => setSelectedPin(pin)} className="group mb-5 break-inside-avoid cursor-pointer overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm transition hover:shadow-xl">
              <div className={`relative overflow-hidden ${pin.aspect}`}>
                <FlatVectorScene scenarioId={pin.scenarioId} groom={g} bride={b} pose={weddingData.pose} showHearts />
                <div className="absolute inset-0 flex items-end bg-slate-950/30 p-3.5 opacity-0 transition group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#111827]">
                    <EyeIcon className="h-3.5 w-3.5 text-[#E11D48]" /> Ver detalle
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3.5">
                <div>
                  <h3 className="text-sm font-bold text-[#111827]">{pin.title}</h3>
                  <p className="text-xs text-[#6B7280]">{pin.couple}</p>
                </div>
                <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: pin.accent }}>{pin.category}</span>
              </div>
            </article>
          );
        })}
      </div>

      {selectedPin && (
        <div onClick={() => setSelectedPin(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-[26px] bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-[#111827]">{selectedPin.title}</h3>
              <button type="button" onClick={() => setSelectedPin(null)} className="rounded-full p-1 hover:bg-slate-100"><XIcon className="h-5 w-5" /></button>
            </div>
            <div className="aspect-video overflow-hidden rounded-[20px]">
              <FlatVectorScene scenarioId={selectedPin.scenarioId} groom={GROOMS.find((x) => x.id === selectedPin.groomId) || GROOMS[2]} bride={BRIDES.find((x) => x.id === selectedPin.brideId) || BRIDES[2]} pose={weddingData.pose} showHearts />
            </div>
            <div className="mt-4 flex justify-end">
              <button type="button" onClick={() => applyPin(selectedPin)} className="rounded-full bg-[#E11D48] px-5 py-2.5 text-xs font-semibold text-white hover:bg-rose-700">
                Abrir en el Editor
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}