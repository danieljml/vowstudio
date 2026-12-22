import type { PricingPlan } from '../types/scenario';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'gratis',
    name: 'Gratis',
    priceSingle: '0 €',
    priceMonthly: '0 €',
    subSingle: '/ siempre',
    subMonthly: '/ siempre',
    features: ['Editor 2D plano completo', '14 personajes y 9 escenarios', 'Guardado local automático'],
    cta: 'Empezar gratis'
  },
  {
    id: 'pro',
    name: 'Pro',
    priceSingle: '29 €',
    priceMonthly: '19 €',
    subSingle: '/ pago único',
    subMonthly: '/ por boda',
    features: ['Enlace público personalizado', 'Confirmaciones RSVP ilimitadas', 'Sin marca de agua'],
    cta: 'Elegir Pro',
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    priceSingle: '49 €',
    priceMonthly: '49 €',
    subSingle: '/ pago único',
    subMonthly: '/ mes',
    features: ['Invitaciones ilimitadas', 'Exportar lista RSVP a CSV', 'Soporte prioritario'],
    cta: 'Elegir Premium'
  }
];