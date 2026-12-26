import type { PricingPlan } from '../types/scenario'

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'esencial',
    name: 'Esencial',
    priceSingle: '$30',
    priceMonthly: '$59',
    subSingle: '/ pago único',
    subMonthly: '/ mes · hasta 3 bodas',
    features: [
      'Editor 2D con 14 personajes y 9 escenarios',
      'Envío por WhatsApp y correo (50 inv. + 1 recordatorio)',
      'Enlace personalizado sin marca de agua',
      'Confirmaciones RSVP en tiempo real',
    ],
    cta: 'Elegir Esencial',
  },
  {
    id: 'pro',
    name: 'Pro',
    priceSingle: '$50',
    priceMonthly: '$99',
    subSingle: '/ pago único',
    subMonthly: '/ mes · hasta 10 bodas',
    features: [
      'Envío y recordatorios automáticos por WhatsApp y correo',
      'Exportar lista RSVP a CSV / Excel',
      'Control de menú, alergias y acompañantes',
      'Guardado en la nube en cualquier dispositivo',
    ],
    cta: 'Elegir Pro',
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    priceSingle: '$80',
    priceMonthly: '$179',
    subSingle: '/ pago único',
    subMonthly: '/ mes · bodas ilimitadas',
    features: [
      'Múltiples tandas de WhatsApp y correo (Save the Date + día B)',
      'Estadísticas de apertura y entrega en vivo',
      'Dominio propio personalizado',
      'Soporte prioritario por WhatsApp',
    ],
    cta: 'Elegir Premium',
  },
]
