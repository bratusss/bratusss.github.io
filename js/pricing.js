// Drukas likme (€/h bez PVN) atkarībā no kopējā gabalu skaita pasūtījumā.
export const RATE_TIERS = [
  { from: 200, rate: 1 },
  { from: 50, rate: 2 },
  { from: 1, rate: 3 }
];
export const MIN_ORDER_QTY = 50;   // mazākus pasūtījumus nepieņemam
export const PROCESSING_FEE = 10;  // € par katru failu (nevis par gabalu)

export function hourlyRate(totalQty) {
  return (RATE_TIERS.find((t) => totalQty >= t.from) || RATE_TIERS[RATE_TIERS.length - 1]).rate;
}
