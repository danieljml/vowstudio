import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BRIDES, GROOMS } from '../data/characters';
import { invitationService } from '../services/invitationService';
import { rsvpService } from '../services/rsvpService';
import { useInvitation } from '../context/InvitationContext';
import { useToast } from '../context/ToastContext';
import { formatDateES } from '../utils/formatDate';
import FlatVectorScene from '../components/editor/WeddingCanvas/FlatVectorScene';
import { CalendarIcon, ClockIcon, HeartIcon, MapPinIcon, SendIcon } from '../components/common/Icons/Icons';

export default function PublicInvitationPage() {
  const { slug = 'sofia-y-mateo' } = useParams();
  const { weddingData } = useInvitation();
  const { showToast } = useToast();

  const data = useMemo(() => {
    const published = invitationService.getBySlug(slug);
    return published ? published.data : weddingData;
  }, [slug, weddingData]);

  const groom = GROOMS.find((g) => g.id === data.groomId) || GROOMS[2];
  const bride = BRIDES.find((b) => b.id === data.brideId) || BRIDES[2];

  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);

  const handleRsvp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    rsvpService.add({
      slug,
      name: name.trim(),
      guests: Number(guests) || 1,
      note: note.trim() || 'Asistencia confirmada',
      status: 'confirmado'
    });
    setDone(true);
    showToast(`¡Gracias, ${name}! Tu respuesta ha sido guardada.`);
  };

  return (
    <main className="mx-auto min-h-screen max-w-xl px-4 py-8">
      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-5 shadow-xl sm:p-7">
        <div className="aspect-video overflow-hidden rounded-[22px] shadow-sm">
          <FlatVectorScene scenarioId={data.scenarioId} groom={groom} bride={bride} pose={data.pose} showHearts={data.showHearts} />
        </div>

        <div className="mt-6 text-center">
          <span className="rounded-full bg-rose-50 px-3.5 py-1 text-xs font-bold" style={{ color: data.accentColor }}>
            {data.subtitle}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-[#111827]">{data.brideName} &amp; {data.groomName}</h1>
          <p className="mt-2 text-sm italic text-[#6B7280]">“{data.specialPhrase}”</p>
          <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{data.message}</p>

          <div className="mt-5 space-y-2 rounded-2xl bg-[#F8F9FA] p-4 text-left text-sm text-[#111827]">
            <div className="flex items-center gap-2.5"><CalendarIcon className="h-4 w-4 text-[#E11D48]" />{formatDateES(data.date)}</div>
            <div className="flex items-center gap-2.5"><ClockIcon className="h-4 w-4 text-[#E11D48]" />{data.time} h</div>
            <div className="flex items-center gap-2.5"><MapPinIcon className="h-4 w-4 text-[#E11D48]" />{data.venue} · {data.address}</div>
          </div>

          <a href={data.mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-[#111827] hover:bg-slate-50">
            <MapPinIcon className="h-4 w-4 text-[#E11D48]" /> Ver ubicación en Google Maps
          </a>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 p-5">
          <h2 className="text-sm font-bold text-[#111827]">Confirmar asistencia (RSVP)</h2>
          {done ? (
            <div className="mt-3 rounded-xl bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-700">
              ¡Gracias, {name}! Nos hace mucha ilusión contar contigo.
            </div>
          ) : (
            <form onSubmit={handleRsvp} className="mt-3 space-y-3">
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre completo" className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-xs outline-none focus:border-[#E11D48]" />
              <div className="grid grid-cols-2 gap-2">
                <select value={guests} onChange={(e) => setGuests(e.target.value)} className="rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2.5 text-xs outline-none">
                  <option value="1">1 persona</option>
                  <option value="2">2 personas</option>
                  <option value="3">3 personas</option>
                  <option value="4">4 personas</option>
                </select>
                <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Alergia o nota" className="rounded-xl border border-slate-200 bg-[#F8F9FA] px-3 py-2.5 text-xs outline-none focus:border-[#E11D48]" />
              </div>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold text-white" style={{ backgroundColor: data.accentColor }}>
                <SendIcon className="h-4 w-4" /> Confirmar asistencia
              </button>
            </form>
          )}
        </div>

        <div className="mt-6 text-center text-xs text-[#6B7280]">
          <Link to="/" className="inline-flex items-center gap-1 font-semibold hover:text-[#E11D48]">
            <HeartIcon className="h-3.5 w-3.5 fill-[#E11D48] text-[#E11D48]" /> Creado con VowStudio
          </Link>
        </div>
      </div>
    </main>
  );
}