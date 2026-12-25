export const rates = [2, 4, 6] as const;
export type Rate = typeof rates[number];
export const payment = 100_000;

// Keep the full-precision amounts until display. Each row is an alternative
// maturity for the same payment, not another instalment in a series.
export function paymentExamples(rate: Rate) {
  return [5, 10, 20].map((years) => {
    const today = payment / (1 + rate / 100) ** years;
    return { years, today, interest: payment - today };
  });
}
