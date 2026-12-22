import type { PricingPlan } from '../types/scenario';

export interface CheckoutResult {
  ok: boolean;
  transactionId: string;
  planId: string;
}

export const paymentService = {
  async processCheckout(plan: PricingPlan, billingPeriod: 'unico' | 'mensual'): Promise<CheckoutResult> {
    await new Promise((resolve) => setTimeout(resolve, 450));
    const txId = `VS-${billingPeriod.toUpperCase()}-${Date.now().toString().slice(-6)}`;
    return {
      ok: true,
      transactionId: txId,
      planId: plan.id
    };
  }
};