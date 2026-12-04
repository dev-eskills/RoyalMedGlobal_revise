export const DEFAULT_USD_INR = 90;

/**
 * Locale-independent digit grouping, so server and browser output always match
 * (no reliance on the runtime's ICU data). indian=true gives 12,34,567.
 */
export function groupDigits(n: number, indian = false) {
  const neg = n < 0;
  const s = String(Math.abs(Math.round(n)));
  let out: string;
  if (!indian || s.length <= 3) out = s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  else out = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + s.slice(-3);
  return (neg ? "-" : "") + out;
}

export function formatUSD(n: number) {
  return "USD " + groupDigits(n);
}

export function formatINR(n: number) {
  return "₹" + groupDigits(n, true);
}

/** ₹ in lakh, e.g. 15.7 lakh */
export function formatLakh(n: number) {
  return "₹" + (n / 100000).toFixed(1).replace(/\.0$/, "") + " lakh";
}

export function feeLabel(fee: number | null, suffix = "/ year") {
  return fee === null ? "To be confirmed" : `${formatUSD(fee)} ${suffix}`;
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
