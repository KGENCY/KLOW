// Routine Tray 묶음 할인 — 슬롯 개수에 따른 자동 할인율
// 1·2개: 0%, 3개: 15%, 4개: 20%, 5개(풀세트): 25%

export function discountPercentForCount(count: number): number {
  if (count >= 5) return 25;
  if (count === 4) return 20;
  if (count === 3) return 15;
  return 0;
}

export type BundleSummary = {
  count: number;
  subtotal: number; // 원가 합
  discountPercent: number;
  savings: number;
  total: number; // 할인 적용 후
};

export function summarizeBundle(prices: number[]): BundleSummary {
  const count = prices.length;
  const subtotal = prices.reduce((s, p) => s + p, 0);
  const discountPercent = discountPercentForCount(count);
  const savings = Math.round((subtotal * discountPercent) / 100);
  return {
    count,
    subtotal,
    discountPercent,
    savings,
    total: subtotal - savings,
  };
}
