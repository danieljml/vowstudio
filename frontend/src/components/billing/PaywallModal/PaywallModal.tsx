import React, { useEffect, useState } from 'react';
import type { PricingPlan } from '../../../types/scenario';
import { CheckIcon, ShieldCheckIcon, XIcon } from '../../common/Icons/Icons';

interface PaywallModalProps {
  plan: PricingPlan | null;
  billingPeriod: 'unico' | 'mensual';
  loading?: boolean;
  onClose: () => void;
  onConfirm: (plan: PricingPlan, extraBlocks?: number) => void;
}

const EXTRA_BLOCK_GUESTS = 50;
const EXTRA_BLOCK_PRICE = 15;
const MAX_EXTRA_BLOCKS = 10;

function parseNumericPrice(raw: string): {
  amount: number;
  symbol: string;
  prefix: boolean;
} {
  const amount =
    Number(raw.replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;
  if (raw.includes('€')) {
    return { amount, symbol: '€', prefix: false };
  }
  return { amount, symbol: '$', prefix: true };
}

function formatMoney(
  amount: number,
  symbol: string,
  prefix: boolean
): string {
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return prefix ? `${symbol}${formatted}` : `${formatted} ${symbol}`;
}

export default function PaywallModal({
  plan,
  billingPeriod,
  loading = false,
  onClose,
  onConfirm,
}: PaywallModalProps) {
  const [extraBlocks, setExtraBlocks] = useState(0);

  useEffect(() => {
    setExtraBlocks(0);
  }, [plan?.id, billingPeriod]);

  useEffect(() => {
    if (!plan) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [plan, loading, onClose]);

  if (!plan) return null;

  const isUnico = billingPeriod === 'unico';
  const rawPrice = isUnico ? plan.priceSingle : plan.priceMonthly;
  const subtitle = isUnico ? plan.subSingle : plan.subMonthly;
  const parsed = parseNumericPrice(rawPrice);
  const extraCost = isUnico ? extraBlocks * EXTRA_BLOCK_PRICE : 0;
  const totalDisplay =
    extraBlocks > 0
      ? formatMoney(parsed.amount + extraCost, parsed.symbol, parsed.prefix)
      : rawPrice;
  const extraUnitLabel = formatMoney(
    EXTRA_BLOCK_PRICE,
    parsed.symbol,
    parsed.prefix
  );

  return (
    <div
      onClick={() => {
        if (!loading) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="paywall-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0" />
            Pago seguro simulado
          </span>
          <button
            type="button"
            aria-label="Cerrar ventana"
            disabled={loading}
            onClick={onClose}
            className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:opacity-50"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#E11D48]">
          {isUnico ? 'Pago único por boda' : 'Estudios / Planners'}
        </p>
        <h3
          id="paywall-modal-title"
          className="mt-0.5 text-xl font-extrabold text-[#111827]"
        >
          Activar Plan {plan.name}
        </h3>

        {plan.features.length > 0 && (
          <div className="mt-4 rounded-2xl border border-slate-200/80 bg-[#F9FAFB] p-4">
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
              Incluye en tu plan
            </p>
            <ul className="space-y-2 text-xs text-[#4B5563]">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E11D48]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {isUnico && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5">
            <div>
              <p className="text-xs font-bold text-[#111827]">
                Invitados adicionales
              </p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">
                +{EXTRA_BLOCK_GUESTS} personas por {extraUnitLabel} c/u
              </p>
            </div>

            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                aria-label="Quitar bloque de 50 invitados"
                disabled={loading || extraBlocks === 0}
                onClick={() => setExtraBlocks((b) => Math.max(0, b - 1))}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-sm font-bold text-[#111827] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </button>
              <span className="min-w-[3.25rem] text-center text-xs font-bold text-[#111827] tabular-nums">
                {extraBlocks > 0 ? `+${extraBlocks * EXTRA_BLOCK_GUESTS}` : '0'}
              </span>
              <button
                type="button"
                aria-label="Agregar bloque de 50 invitados"
                disabled={loading || extraBlocks >= MAX_EXTRA_BLOCKS}
                onClick={() =>
                  setExtraBlocks((b) => Math.min(MAX_EXTRA_BLOCKS, b + 1))
                }
                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-sm font-bold text-[#111827] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-100 pt-4">
          <div>
            <span className="text-xs font-medium text-[#6B7280]">
              Total a pagar
            </span>
            {extraBlocks > 0 && (
              <p className="text-[11px] text-[#6B7280]">
                {rawPrice} + {formatMoney(extraCost, parsed.symbol, parsed.prefix)}
              </p>
            )}
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-[#111827] tabular-nums">
              {totalDisplay}
            </span>
            <span className="text-xs text-[#6B7280]">{subtitle}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="flex-1 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-[#6B7280] transition hover:bg-slate-50 hover:text-[#111827] disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={loading}
            aria-busy={loading}
            onClick={() => onConfirm(plan, extraBlocks)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E11D48] py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]/40 focus-visible:ring-offset-2 disabled:opacity-60"
          >
            {loading && (
              <span
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
            )}
            <span>{loading ? 'Procesando...' : 'Confirmar pago'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}