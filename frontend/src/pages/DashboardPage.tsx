import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { invitationService } from '../services/invitationService';
import { rsvpService } from '../services/rsvpService';
import { CheckIcon, LayersIcon, SparklesIcon } from '../components/common/Icons/Icons';

export default function DashboardPage() {
  const { user } = useAuth();
  const published = useMemo(() => invitationService.listPublished(), []);
  const rsvps = useMemo(() => rsvpService.list(), []);
  const confirmedGuests = rsvps
    .filter((r) => r.status === 'confirmado')
    .reduce((acc, r) => acc + r.guests, 0);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827]">Hola, {user?.name || 'Creador'}</h1>
          <p className="text-sm text-[#6B7280]">Gestiona tus invitaciones y las confirmaciones RSVP.</p>
        </div>
        <Link to="/editor" className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48] px-5 py-2.5 text-xs font-semibold text-white hover:bg-rose-700">
          <SparklesIcon className="h-4 w-4" /> Abrir Editor
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-[20px] border border-slate-200 bg-white p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-[#E11D48]"><LayersIcon className="h-5 w-5" /></div>
          <div><p className="text-xs text-[#6B7280]">Publicadas</p><p className="text-xl font-extrabold text-[#111827]">{published.length}</p></div>
        </div>
        <div className="flex items-center gap-3 rounded-[20px] border border-slate-200 bg-white p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><CheckIcon className="h-5 w-5" /></div>
          <div><p className="text-xs text-[#6B7280]">Invitados confirmados</p><p className="text-xl font-extrabold text-[#111827]">{confirmedGuests}</p></div>
        </div>
        <div className="flex items-center gap-3 rounded-[20px] border border-slate-200 bg-white p-5">
          <div><p className="text-xs text-[#6B7280]">Plan actual</p><p className="text-xl font-extrabold uppercase text-[#111827]">{user?.plan || 'gratis'}</p></div>
        </div>
      </div>

      {published.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-bold text-[#111827]">Enlaces publicados</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {published.map((item) => (
              <div key={item.slug} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="text-sm font-bold text-[#111827]">{item.data.brideName} &amp; {item.data.groomName}</p>
                  <p className="font-mono text-[11px] text-[#6B7280]">/boda/{item.slug}</p>
                </div>
                <Link to={`/boda/${item.slug}`} className="rounded-full bg-[#111827] px-3.5 py-1.5 text-xs font-semibold text-white">Ver pública</Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="text-base font-bold text-[#111827]">Confirmaciones RSVP</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F9FA] text-[11px] uppercase text-[#6B7280]">
              <tr>
                <th className="px-5 py-3">Invitado</th>
                <th className="px-5 py-3">Personas</th>
                <th className="px-5 py-3">Nota</th>
                <th className="px-5 py-3">Fecha</th>
                <th className="px-5 py-3 text-right">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rsvps.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-3 font-semibold text-[#111827]">{r.name}</td>
                  <td className="px-5 py-3">{r.guests}</td>
                  <td className="px-5 py-3 text-[#6B7280]">{r.note}</td>
                  <td className="px-5 py-3 text-[#6B7280]">{r.createdAt}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${r.status === 'confirmado' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {r.status === 'confirmado' ? 'Confirmado' : r.status === 'pendiente' ? 'Pendiente' : 'No asiste'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}