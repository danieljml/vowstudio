import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PricingPlans from '../components/billing/PricingPlans/PricingPlans';
import PaywallModal from '../components/billing/PaywallModal/PaywallModal';
import { paymentService } from '../services/paymentService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import type { PricingPlan } from '../types/scenario';

export default function CheckoutPage() {
  const [period, setPeriod] = useState<'unico' | 'mensual'>('unico');
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const { isLoggedIn } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSelect = (plan: PricingPlan) => {
    if (plan.id === 'gratis') {
      navigate(isLoggedIn ? '/editor' : '/register');
      return;
    }
    setSelectedPlan(plan);
  };

  const handleConfirm = async (plan: PricingPlan) => {
    setLoading(true);
    const res = await paymentService.processCheckout(plan, period);
    setLoading(false);
    setSelectedPlan(null);
    if (res.ok) {
      showToast(`Plan ${plan.name} activado (${res.transactionId}).`);
      navigate(isLoggedIn ? '/editor' : '/login', { state: { from: '/editor' } });
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-[#111827]">Planes claros para tu gran día</h1>
        <div className="mt-6 inline-flex rounded-full border border-slate-200 bg-white p-1">
          <button type="button" onClick={() => setPeriod('unico')} className={`rounded-full px-5 py-2 text-xs font-semibold ${period === 'unico' ? 'bg-[#111827] text-white' : 'text-[#6B7280]'}`}>Pago único por boda</button>
          <button type="button" onClick={() => setPeriod('mensual')} className={`rounded-full px-5 py-2 text-xs font-semibold ${period === 'mensual' ? 'bg-[#111827] text-white' : 'text-[#6B7280]'}`}>Estudios / Planners</button>
        </div>
      </div>

      <PricingPlans billingPeriod={period} onSelectPlan={handleSelect} />
      <PaywallModal plan={selectedPlan} billingPeriod={period} loading={loading} onClose={() => setSelectedPlan(null)} onConfirm={handleConfirm} />
    </main>
  );
}