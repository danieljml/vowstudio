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

  const isUnico = period === 'unico';

  const handleTryFree = () => {
    navigate(isLoggedIn ? '/editor' : '/register');
  };

  const handleSelect = (plan: PricingPlan) => {
    if (plan.id === 'gratis') {
      handleTryFree();
      return;
    }
    setSelectedPlan(plan);
  };

  const handleConfirm = async (plan: PricingPlan, extraBlocks = 0) => {
    setLoading(true);
    try {
      const res = await paymentService.processCheckout(plan, period);
      if (res.ok) {
        setSelectedPlan(null);
        const extraLabel =
          isUnico && extraBlocks > 0
            ? ` + ${extraBlocks * 50} invitados extra`
            : '';
        showToast(
          `Plan ${plan.name}${extraLabel} activado (${res.transactionId}).`
        );
        navigate(isLoggedIn ? '/editor' : '/login', {
          state: { from: '/editor' },
        });
      } else {
        showToast('No se pudo procesar el pago. Intenta nuevamente.');
      }
    } catch {
      showToast('Ocurrió un error al procesar el pago. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F9FAFB]">
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Planes claros para tu gran día
          </h1>

          <p className="mt-2 text-sm text-[#6B7280]">
            {isUnico
              ? 'Desde $30 para 50 invitados · Envíos por WhatsApp y correo incluidos.'
              : 'Tarifas mensuales para estudios y planners · WhatsApp y correo incluidos.'}
          </p>

          <div
            role="group"
            aria-label="Modalidad de facturación"
            className="mt-6 inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm"
          >
            <button
              type="button"
              aria-pressed={isUnico}
              onClick={() => setPeriod('unico')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]/30 ${
                isUnico
                  ? 'bg-[#111827] text-white shadow-sm'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Pago único por boda
            </button>
            <button
              type="button"
              aria-pressed={!isUnico}
              onClick={() => setPeriod('mensual')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]/30 ${
                !isUnico
                  ? 'bg-[#111827] text-white shadow-sm'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Estudios / Planners
            </button>
          </div>
        </header>

        <PricingPlans billingPeriod={period} onSelectPlan={handleSelect} />

        {isUnico && (
          <section className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[20px] border border-slate-200/80 bg-white px-6 py-4 shadow-sm sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold text-[#111827]">
                ¿Solo quieres probar cómo quedaría tu invitación?
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280]">
                Accede gratis al editor 2D con 14 personajes y 9 escenarios; paga
                únicamente cuando quieras enviarla.
              </p>
            </div>
            <button
              type="button"
              onClick={handleTryFree}
              className="shrink-0 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-[#111827] transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Empezar gratis
            </button>
          </section>
        )}

        <PaywallModal
          plan={selectedPlan}
          billingPeriod={period}
          loading={loading}
          onClose={() => setSelectedPlan(null)}
          onConfirm={handleConfirm}
        />
      </main>
    </div>
  );
}