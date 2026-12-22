import React from 'react';
import type { PricingPlan } from '../../../types/scenario';
import { ShieldCheckIcon, XIcon } from '../../common/Icons/Icons';

interface PaywallModalProps {
  plan: PricingPlan | null;
  billingPeriod: 'unico' | 'mensual';
  loading?: boolean;
  onClose: () => void;
  onConfirm: (plan: PricingPlan) => void;
}

export default function PaywallModal({ plan, billingPeriod, loading = false, onClose, onConfirm }: PaywallModalProps) {
  if (!plan) return null;

  const priceLabel = billingPeriod === 'unico'
    ? `${plan.priceSingle} ${plan.subSingle}`
    : `${plan.priceMonthly} ${plan.subMonthly}`;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            Pago seguro simulado
          </span>
          <button type="button" onClick={onClose} className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
            <XIcon className="h-4 w-4" />
          </button>
        </div>
        <h3 className="mt-4 text-lg font-extrabold text-[#111827]">Activar Plan {plan.name}</h3>
        <p className="mt-1 text-xs text-[#6B7280]">Total: <strong className="text-[#111827]">{priceLabel}</strong></p>
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onClose} className="flex-1 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-[#6B7280]">
            Cancelar
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => onConfirm(plan)}
            className="flex-1 rounded-full bg-[#E11D48] py-2.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
          >
            {loading ? 'Procesando...' : 'Confirmar pago'}
          </button>
        </div>
      </div>
    </div>
  );
}