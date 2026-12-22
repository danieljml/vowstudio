import React from 'react';
import { ACCENT_SWATCHES } from '../../../data/scenarios';
import type { WeddingData } from '../../../types/invitation';

interface WeddingFormProps {
  mode: 'info' | 'style';
  data: WeddingData;
  onChange: <K extends keyof WeddingData>(key: K, value: WeddingData[K]) => void;
}

export default function WeddingForm({ mode, data, onChange }: WeddingFormProps) {
  if (mode === 'style') {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#111827]">4. Animación y estilo</h3>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#6B7280]">Color de acento</label>
          <div className="flex flex-wrap gap-2">
            {ACCENT_SWATCHES.map((sw) => (
              <button
                key={sw.hex}
                type="button"
                title={sw.name}
                onClick={() => onChange('accentColor', sw.hex)}
                className={`h-8 w-8 rounded-full transition ${data.accentColor === sw.hex ? 'ring-2 ring-[#111827] ring-offset-2' : ''}`}
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F8F9FA] p-3">
          <span className="text-xs font-semibold text-[#111827]">Corazones flotantes</span>
          <button
            type="button"
            onClick={() => onChange('showHearts', !data.showHearts)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold ${data.showHearts ? 'bg-[#E11D48] text-white' : 'bg-slate-200 text-slate-600'}`}
          >
            {data.showHearts ? 'Activado' : 'Desactivado'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <h3 className="text-base font-bold text-[#111827]">1. Información de los novios</h3>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Novia</label>
          <input type="text" value={data.brideName} onChange={(e) => onChange('brideName', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Novio</label>
          <input type="text" value={data.groomName} onChange={(e) => onChange('groomName', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Fecha</label>
          <input type="date" value={data.date} onChange={(e) => onChange('date', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Hora</label>
          <input type="time" value={data.time} onChange={(e) => onChange('time', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Lugar</label>
        <input type="text" value={data.venue} onChange={(e) => onChange('venue', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Dirección</label>
        <input type="text" value={data.address} onChange={(e) => onChange('address', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Google Maps</label>
        <input type="url" value={data.mapsUrl} onChange={(e) => onChange('mapsUrl', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Frase especial</label>
        <input type="text" value={data.specialPhrase} onChange={(e) => onChange('specialPhrase', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-[#6B7280]">Mensaje</label>
        <textarea rows={2} value={data.message} onChange={(e) => onChange('message', e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48] focus:bg-white" />
      </div>
    </div>
  );
}