import type { PropertyRow } from "../types/data";

const getField = (r: PropertyRow, key: string): unknown =>
  r[key as keyof PropertyRow];

export const bucketColumn = (
  data: PropertyRow[],
  column: string,
  maxCategories = 10
): string[] => {
  const values = data.map((r) => String(getField(r, column)));
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, maxCategories).map(([k]) => k);
  return values.map((v) => (top.includes(v) ? v : "Other"));
};

export const binNumeric = (
  data: PropertyRow[],
  column: keyof PropertyRow,
  bins: [string, number, number][]
): string[] => {
  return data.map((r) => {
    const v = r[column] as number | null;
    if (v == null) return "Unknown";
    for (const [label, lo, hi] of bins) {
      if (v >= lo && v < hi) return label;
    }
    return bins[bins.length - 1][0];
  });
};

export const DISTANCE_BINS: [string, number, number][] = [
  ["0–5 km", 0, 5],
  ["5–10 km", 5, 10],
  ["10–20 km", 10, 20],
  ["20–30 km", 20, 30],
  ["30+ km", 30, Infinity],
];

export const BEDROOM_BINS: [string, number, number][] = [
  ["1", 1, 2],
  ["2", 2, 3],
  ["3", 3, 4],
  ["4", 4, 5],
  ["5", 5, 6],
  ["6+", 6, Infinity],
];

export const BATHROOM_BINS: [string, number, number][] = [
  ["1", 1, 2],
  ["2", 2, 3],
  ["3", 3, 4],
  ["4+", 4, Infinity],
];

export const PRICE_BINS: [string, number, number][] = [
  ["<$500K", 0, 500_000],
  ["$500K–$1M", 500_000, 1_000_000],
  ["$1M–$1.5M", 1_000_000, 1_500_000],
  ["$1.5M–$2M", 1_500_000, 2_000_000],
  ["$2M–$3M", 2_000_000, 3_000_000],
  ["$3M+", 3_000_000, Infinity],
];

export type GroupByOption = {
  label: string;
  key: string;
  getGroups: (data: PropertyRow[]) => string[];
};

export const GROUP_BY_OPTIONS: GroupByOption[] = [
  {
    label: "None",
    key: "none",
    getGroups: (data) => data.map(() => "All"),
  },
  {
    label: "Property Type",
    key: "Type",
    getGroups: (data) => data.map((r) => {
      const labels: Record<string, string> = { h: "House", t: "Townhouse", u: "Unit" };
      return labels[r.Type] ?? r.Type;
    }),
  },
  {
    label: "Region",
    key: "Regionname",
    getGroups: (data) => bucketColumn(data, "Regionname", 8),
  },
  {
    label: "Bedrooms",
    key: "Bedroom",
    getGroups: (data) => binNumeric(data, "Bedroom", BEDROOM_BINS),
  },
  {
    label: "Bathrooms",
    key: "Bathroom",
    getGroups: (data) => binNumeric(data, "Bathroom", BATHROOM_BINS),
  },
  {
    label: "Distance from CBD",
    key: "Distance",
    getGroups: (data) => binNumeric(data, "Distance", DISTANCE_BINS),
  },
  {
    label: "Sale Year",
    key: "sale_year",
    getGroups: (data) => data.map((r) => String(r.Date.getFullYear())),
  },
  {
    label: "Suburb (Top 10)",
    key: "Suburb",
    getGroups: (data) => bucketColumn(data, "Suburb", 10),
  },
];

export const computeCorrelationMatrix = (
  data: PropertyRow[],
  columns: string[]
): { matrix: number[][]; columns: string[] } => {
  const n = data.length;

  const matrix: number[][] = [];
  for (let i = 0; i < columns.length; i++) {
    const row: number[] = [];
    for (let j = 0; j < columns.length; j++) {
      if (i === j) {
        row.push(1);
        continue;
      }
      const validPairs: [number, number][] = [];
      for (let k = 0; k < n; k++) {
        const vi = getField(data[k], columns[i]) as number;
        const vj = getField(data[k], columns[j]) as number;
        if (vi != null && vj != null && !isNaN(vi) && !isNaN(vj))
          validPairs.push([vi, vj]);
      }
      if (validPairs.length < 2) {
        row.push(0);
        continue;
      }
      const mi = validPairs.reduce((a, [v]) => a + v, 0) / validPairs.length;
      const mj = validPairs.reduce((a, [, v]) => a + v, 0) / validPairs.length;
      const cov =
        validPairs.reduce((a, [vi, vj]) => a + (vi - mi) * (vj - mj), 0) /
        validPairs.length;
      const si = Math.sqrt(
        validPairs.reduce((a, [v]) => a + (v - mi) ** 2, 0) / validPairs.length
      );
      const sj = Math.sqrt(
        validPairs.reduce((a, [, v]) => a + (v - mj) ** 2, 0) / validPairs.length
      );
      row.push(si && sj ? cov / (si * sj) : 0);
    }
    matrix.push(row);
  }
  return { matrix, columns };
};
