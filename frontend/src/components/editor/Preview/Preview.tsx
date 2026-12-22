import React from 'react';
import { formatDateES } from '../../../utils/formatDate';
import type { WeddingData } from '../../../types/invitation';
import { CalendarIcon, ClockIcon, CopyIcon, MapPinIcon, SmartphoneIcon, SparklesIcon } from '../../common/Icons/Icons';

interface PreviewProps {
  data: WeddingData;
  onOpenMobile: () => void;
  onCopyLink: () => void;
  onPublish: () => void;
}

export default function Preview({ data, onOpenMobile, onCopyLink, onPublish }: PreviewProps) {
  return (
    <div className="space-y-4">
      <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold" style={{ color: data.accentColor }}>
        {data.subtitle}
      </span>
      <h3 className="text-2xl font-extrabold text-[#111827]">
        {data.brideName} &amp; {data.groomName}
      </h3>
      <p className="text-xs italic text-[#6B7280]">“{data.specialPhrase}”</p>
      <p className="text-xs leading-relaxed text-[#6B7280]">{data.message}</p>

      <div className="space-y-1.5 text-xs text-[#111827]">
        <div className="flex items-center gap-2"><CalendarIcon className="h-4 w-4 text-[#E11D48]" />{formatDateES(data.date)}</div>
        <div className="flex items-center gap-2"><ClockIcon className="h-4 w-4 text-[#E11D48]" />{data.time} h</div>
        <div className="flex items-center gap-2"><MapPinIcon className="h-4 w-4 text-[#E11D48]" />{data.venue}</div>
      </div>

      <div className="flex flex-col gap-2 pt-2">
        <button type="button" onClick={onPublish} className="inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold text-white shadow-sm" style={{ backgroundColor: data.accentColor }}>
          <SparklesIcon className="h-4 w-4" />
          Publicar invitación
        </button>
        <button type="button" onClick={onOpenMobile} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-[#111827] hover:bg-slate-50">
          <SmartphoneIcon className="h-4 w-4 text-[#E11D48]" />
          Abrir vista móvil
        </button>
        <button type="button" onClick={onCopyLink} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-[#111827] hover:bg-slate-50">
          <CopyIcon className="h-3.5 w-3.5" />
          Copiar enlace compartible
        </button>
      </div>
    </div>
  );
}