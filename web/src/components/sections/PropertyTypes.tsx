import { useMemo } from "react";
import Plot from "../Plot";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { Section } from "../layout/Section";
import { formatPriceFull, formatNumber } from "../../utils/formatters";
import { PLOTLY_LAYOUT, PLOTLY_CONFIG, CHART_COLORS } from "../../utils/colors";

const TYPE_LABELS: Record<string, string> = {
  h: "House",
  t: "Townhouse",
  u: "Unit",
};

export const PropertyTypes = () => {
  const { data } = useData();

  const { types, counts, medians } = useMemo(() => {
    const countMap = new Map<string, number>();
    const priceMap = new Map<string, number[]>();
    for (const r of data) {
      const label = TYPE_LABELS[r.Type] ?? r.Type;
      countMap.set(label, (countMap.get(label) ?? 0) + 1);
      const arr = priceMap.get(label) ?? [];
      arr.push(r.Price);
      priceMap.set(label, arr);
    }
    const sorted = [...countMap.entries()].sort((a, b) => b[1] - a[1]);
    const types = sorted.map(([t]) => t);
    const counts = sorted.map(([, c]) => c);
    const medians = types.map((t) => {
      const p = priceMap.get(t)!.sort((a, b) => a - b);
      return p[Math.floor(p.length / 2)];
    });
    return { types, counts, medians };
  }, [data]);

  const medianSorted = useMemo(() => {
    const pairs = types.map((t, i) => ({ type: t, median: medians[i], count: counts[i] }));
    return pairs.sort((a, b) => a.median - b.median);
  }, [types, medians, counts]);

  return (
    <Section id="property-types" title="Property Types" number={4}>
      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
            Sales Volume by Type
          </h3>
          <Plot
            data={[
              {
                y: types,
                x: counts,
                type: "bar",
                orientation: "h",
                marker: { color: CHART_COLORS[0] },
                hovertemplate: "%{y}: %{x:,} sales<extra></extra>",
              },
            ]}
            layout={{
              ...PLOTLY_LAYOUT,
              margin: { ...PLOTLY_LAYOUT.margin, l: 120 },
              yaxis: { ...PLOTLY_LAYOUT.yaxis, autorange: "reversed" as const },
              xaxis: { ...PLOTLY_LAYOUT.xaxis, title: "Number of Sales" },
            }}
            config={PLOTLY_CONFIG}
            useResizeHandler
            className="w-full"
            style={{ height: 300 }}
          />
        </Card>

        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
            Median Price by Type
          </h3>
          <Plot
            data={[
              {
                y: medianSorted.map((r) => r.type),
                x: medianSorted.map((r) => r.median),
                type: "bar",
                orientation: "h",
                marker: { color: CHART_COLORS[2] },
                hovertemplate: "%{y}: %{x:$,.0f}<extra></extra>",
              },
            ]}
            layout={{
              ...PLOTLY_LAYOUT,
              margin: { ...PLOTLY_LAYOUT.margin, l: 120 },
              xaxis: { ...PLOTLY_LAYOUT.xaxis, title: "Median Price ($)" },
            }}
            config={PLOTLY_CONFIG}
            useResizeHandler
            className="w-full"
            style={{ height: 300 }}
          />
        </Card>
      </div>

      <Card>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
          Summary Table
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fff9e6]">
                <th className="text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Type</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Sales</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Share</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Median Price</th>
              </tr>
            </thead>
            <tbody>
              {types.map((t, i) => (
                <tr key={t} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
                  <td className="px-3 py-2 font-medium">{t}</td>
                  <td className="px-3 py-2 text-right font-mono">{formatNumber(counts[i])}</td>
                  <td className="px-3 py-2 text-right font-mono">
                    {((counts[i] / data.length) * 100).toFixed(1)}%
                  </td>
                  <td className="px-3 py-2 text-right font-mono">{formatPriceFull(medians[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Section>
  );
};
