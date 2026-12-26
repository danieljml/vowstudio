import React from 'react';
import { PRICING_PLANS } from '../../../data/pricingPlans';
import type { PricingPlan } from '../../../types/scenario';
import { CheckIcon } from '../../common/Icons/Icons';

interface PricingPlansProps {
  billingPeriod: 'unico' | 'mensual';
  onSelectPlan: (plan: PricingPlan) => void;
}

interface PlanMeta {
  badgeUnico: string;
  subtitleUnico: string;
  subtitleMensual: string;
}

const PLAN_META: Record<string, PlanMeta> = {
  esencial: {
    badgeUnico: 'Hasta 50 invitados · $0.60 / inv.',
    subtitleUnico: 'Ideal para bodas íntimas',
    subtitleMensual: 'Para planners que inician',
  },
  pro: {
    badgeUnico: 'Hasta 100 invitados · $0.50 / inv.',
    subtitleUnico: 'Todo lo de Esencial, más:',
    subtitleMensual: 'Todo lo de Esencial, más:',
  },
  premium: {
    badgeUnico: 'Hasta 200 invitados · $0.40 / inv.',
    subtitleUnico: 'Todo lo de Pro, más:',
    subtitleMensual: 'Todo lo de Pro, más:',
  },
};

export default function PricingPlans({
  billingPeriod,
  onSelectPlan,
}: PricingPlansProps) {
  const isUnico = billingPeriod === 'unico';
  const visiblePlans = PRICING_PLANS.filter((plan) => plan.id !== 'gratis');

  return (
    <div className="grid grid-cols-1 items-stretch gap-x-6 gap-y-8 md:grid-cols-3">
      {visiblePlans.map((plan) => {
        const isPopular = Boolean(plan.popular);
        const price = isUnico ? plan.priceSingle : plan.priceMonthly;
        const periodLabel = isUnico ? plan.subSingle : plan.subMonthly;
        const meta = PLAN_META[plan.id];
        const subtitle = isUnico ? meta?.subtitleUnico : meta?.subtitleMensual;

        return (
          <article
            key={plan.id}
            className={`relative flex flex-col justify-between rounded-[24px] bg-white p-7 transition-shadow ${
              isPopular
                ? 'border border-[#E11D48] shadow-xl shadow-rose-100/70 md:-translate-y-1.5'
                : 'border border-slate-200/80 shadow-sm hover:shadow-md'
            }`}
          >
            {isPopular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#E11D48] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                Más popular
              </span>
            )}

            <div>
              <h2 className="text-base font-bold text-[#111827]">{plan.name}</h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                <span className="text-4xl font-extrabold tracking-tight text-[#111827] tabular-nums">
                  {price}
                </span>
                <span className="text-xs text-[#6B7280]">{periodLabel}</span>
              </div>

              {isUnico && meta?.badgeUnico && (
                <span className="mt-3 inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-[#E11D48]">
                  {meta.badgeUnico}
                </span>
              )}

              {subtitle && (
                <p className="mt-3 text-xs text-[#6B7280]">{subtitle}</p>
              )}

              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563]">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan(plan)}
              className={`mt-8 w-full rounded-full py-2.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                isPopular
                  ? 'bg-[#E11D48] text-white shadow-sm hover:bg-rose-700 focus-visible:ring-[#E11D48]/40'
                  : 'border border-slate-200 text-[#111827] hover:bg-slate-50 focus-visible:ring-slate-300'
              }`}
            >
              {plan.cta}
            </button>
          </article>
        );
      })}
    </div>
  );
}