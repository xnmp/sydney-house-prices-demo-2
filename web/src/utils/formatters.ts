export const formatPrice = (v: number): string => {
  if (Math.abs(v) >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  if (Math.abs(v) >= 1_000) return `$${(v / 1_000).toFixed(0)}K`;
  return `$${v.toFixed(0)}`;
};

export const formatPriceFull = (v: number): string =>
  `$${v.toLocaleString("en-AU", { maximumFractionDigits: 0 })}`;

export const formatNumber = (v: number): string =>
  v.toLocaleString("en-AU", { maximumFractionDigits: 0 });

export const formatPercent = (v: number, decimals = 1): string =>
  `${v.toFixed(decimals)}%`;

export const formatR2 = (v: number): string => v.toFixed(3);
