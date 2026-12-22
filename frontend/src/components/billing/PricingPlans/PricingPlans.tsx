import React from 'react';
import { PRICING_PLANS } from '../../../data/pricingPlans';
import type { PricingPlan } from '../../../types/scenario';
import { CheckIcon } from '../../common/Icons/Icons';

interface PricingPlansProps {
  billingPeriod: 'unico' | 'mensual';
  onSelectPlan: (plan: PricingPlan) => void;
}

export default function PricingPlans({ billingPeriod, onSelectPlan }: PricingPlansProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {PRICING_PLANS.map((plan) => (
        <div
          key={plan.id}
          className={`flex flex-col justify-between rounded-[24px] bg-white p-7 ${plan.popular ? 'border-2 border-[#E11D48] shadow-xl shadow-rose-100/70' : 'border border-slate-200/80 shadow-sm'}`}
        >
          <div>
            <h2 className="text-base font-bold text-[#111827]">{plan.name}</h2>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-[#111827]">
                {billingPeriod === 'unico' ? plan.priceSingle : plan.priceMonthly}
              </span>
              <span className="text-xs text-[#6B7280]">
                {billingPeriod === 'unico' ? plan.subSingle : plan.subMonthly}
              </span>
            </div>
            <ul className="mt-6 space-y-2.5 text-xs text-[#6B7280]">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 shrink-0 text-[#E11D48]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => onSelectPlan(plan)}
            className={`mt-8 w-full rounded-full py-2.5 text-xs font-semibold transition ${plan.popular ? 'bg-[#E11D48] text-white hover:bg-rose-700' : 'border border-slate-200 text-[#111827] hover:bg-slate-50'}`}
          >
            {plan.cta}
          </button>
        </div>
      ))}
    </div>
  );
}