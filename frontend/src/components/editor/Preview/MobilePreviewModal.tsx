import React, { useState } from 'react';
import FlatVectorScene from '../WeddingCanvas/FlatVectorScene';
import { formatDateES } from '../../../utils/formatDate';
import { generateSlug } from '../../../utils/generateSlug';
import { rsvpService } from '../../../services/rsvpService';
import { useToast } from '../../../context/ToastContext';
import type { BrideCharacter, GroomCharacter } from '../../../types/character';
import type { WeddingData } from '../../../types/invitation';
import { CalendarIcon, ClockIcon, MapPinIcon, SendIcon, XIcon } from '../../common/Icons/Icons';

interface MobilePreviewModalProps {
  isOpen: boolean;
  data: WeddingData;
  groom: GroomCharacter;
  bride: BrideCharacter;
  onClose: () => void;
}

export default function MobilePreviewModal({ isOpen, data, groom, bride, onClose }: MobilePreviewModalProps) {
  const { showToast } = useToast();
  const [guestName, setGuestName] = useState('');
  const [guests, setGuests] = useState('2');
  const [done, setDone] = useState(false);

  if (!isOpen) return null;
  const slug = generateSlug(data.brideName, data.groomName);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    rsvpService.add({
      slug,
      name: guestName.trim(),
      guests: Number(guests) || 1,
      note: 'Confirmado desde vista móvil',
      status: 'confirmado'
    });
    setDone(true);
    showToast(`¡Confirmación RSVP guardada para ${guestName}!`);
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[380px] overflow-hidden rounded-[40px] border-[8px] border-[#111827] bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#111827] px-5 py-2.5 text-[11px] text-white">
          <span className="truncate font-mono text-slate-300">vowstudio.app/boda/{slug}</span>
          <button type="button" onClick={onClose} className="rounded-full bg-white/15 p-1">
            <XIcon className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="max-h-[78vh] overflow-y-auto p-5">
          <div className="aspect-video w-full overflow-hidden rounded-[20px] shadow-sm">
            <FlatVectorScene
              scenarioId={data.scenarioId}
              groom={groom}
              bride={bride}
              groomOverrides={data.groomOverrides}
              brideOverrides={data.brideOverrides}
              pose={data.pose}
              showHearts={data.showHearts}
            />
          </div>
          <div className="mt-4 text-center">
            <span className="rounded-full bg-rose-50 px-3 py-1 text-[10px] font-bold" style={{ color: data.accentColor }}>{data.subtitle}</span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#111827]">{data.brideName} &amp; {data.groomName}</h3>
            <p className="mt-1 text-xs italic text-[#6B7280]">“{data.specialPhrase}”</p>
            <div className="mt-4 space-y-1.5 rounded-2xl bg-[#F8F9FA] p-4 text-left text-xs text-[#111827]">
              <div className="flex items-center gap-2"><CalendarIcon className="h-4 w-4 text-[#E11D48]" />{formatDateES(data.date)}</div>
              <div className="flex items-center gap-2"><ClockIcon className="h-4 w-4 text-[#E11D48]" />{data.time} h</div>
              <div className="flex items-center gap-2"><MapPinIcon className="h-4 w-4 text-[#E11D48]" />{data.venue}</div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 p-4">
            <h4 className="text-xs font-bold text-[#111827]">Confirmar asistencia (RSVP)</h4>
            {done ? (
              <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-center text-xs font-semibold text-emerald-700">
                ¡Gracias, {guestName}! Tu asistencia está confirmada.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
                <input type="text" required value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Tu nombre" className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none focus:border-[#E11D48]" />
                <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2 text-xs outline-none">
                  <option value="1">1 persona</option>
                  <option value="2">2 personas</option>
                  <option value="3">3 personas</option>
                </select>
                <button type="submit" className="inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold text-white" style={{ backgroundColor: data.accentColor }}>
                  <SendIcon className="h-3.5 w-3.5" />
                  Confirmar asistencia
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}