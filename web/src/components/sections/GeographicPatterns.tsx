import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { StatCard } from "../layout/StatCard";
import { Section } from "../layout/Section";
import { formatPriceFull, formatNumber } from "../../utils/formatters";
import { PLOTLY_LAYOUT, PLOTLY_CONFIG, CHART_COLORS } from "../../utils/colors";

export const GeographicPatterns = () => {
  const { data } = useData();
  const [showOutliers, setShowOutliers] = useState(false);

  const suburbStats = useMemo(() => {
    const map = new Map<string, number[]>();
    for (const r of data) {
      const arr = map.get(r.suburb) ?? [];
      arr.push(r.price);
      map.set(r.suburb, arr);
    }
    const stats = [...map.entries()]
      .filter(([, p]) => p.length >= 10)
      .map(([suburb, prices]) => {
        const sorted = [...prices].sort((a, b) => a - b);
        return {
          suburb,
          median: sorted[Math.floor(sorted.length / 2)],
          count: prices.length,
        };
      })
      .sort((a, b) => b.median - a.median);
    return stats;
  }, [data]);

  const filteredData = useMemo(
    () => (showOutliers ? data : data.filter((r) => r.price <= 10_000_000)),
    [data, showOutliers]
  );

  return (
    <Section id="geography" title="Geographic Patterns" number={6}>
      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b]">
              Price vs Distance from CBD
            </h3>
            <label className="flex items-center gap-1.5 text-xs text-[#6b6b6b] cursor-pointer">
              <input
                type="checkbox"
                checked={showOutliers}
                onChange={(e) => setShowOutliers(e.target.checked)}
                className="accent-[#b5920a]"
              />
              Show outliers
            </label>
          </div>
          <Plot
            data={[
              {
                x: filteredData.map((r) => r.km_from_cbd),
                y: filteredData.map((r) => r.price),
                type: "scattergl",
                mode: "markers",
                marker: { size: 3, color: CHART_COLORS[0], opacity: 0.3 },
                hovertemplate:
                  "%{x:.1f} km from CBD<br>%{y:$,.0f}<extra></extra>",
              },
            ]}
            layout={{
              ...PLOTLY_LAYOUT,
              xaxis: { ...PLOTLY_LAYOUT.xaxis, title: "Distance from CBD (km)" },
              yaxis: { ...PLOTLY_LAYOUT.yaxis, title: "Price ($)" },
            }}
            config={PLOTLY_CONFIG}
            useResizeHandler
            className="w-full"
            style={{ height: 450 }}
          />
        </Card>

        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-2">
            Geographic Price Map
          </h3>
          <Plot
            data={[
              {
                x: data.map((r) => r.suburb_lng),
                y: data.map((r) => r.suburb_lat),
                type: "scattergl",
                mode: "markers",
                marker: {
                  size: 4,
                  color: data.map((r) => Math.log10(r.price)),
                  colorscale: "YlOrBr",
                  colorbar: { title: "log₁₀($)", thickness: 15 },
                  opacity: 0.4,
                },
                text: data.map(
                  (r) => `${r.suburb}<br>${formatPriceFull(r.price)}`
                ),
                hovertemplate: "%{text}<extra></extra>",
              },
            ]}
            layout={{
              ...PLOTLY_LAYOUT,
              xaxis: { ...PLOTLY_LAYOUT.xaxis, title: "Longitude", scaleanchor: "y" },
              yaxis: { ...PLOTLY_LAYOUT.yaxis, title: "Latitude" },
            }}
            config={PLOTLY_CONFIG}
            useResizeHandler
            className="w-full"
            style={{ height: 450 }}
          />
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
            Top 10 Suburbs (min 10 sales)
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fff9e6]">
                <th className="text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Suburb</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Median</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Sales</th>
              </tr>
            </thead>
            <tbody>
              {suburbStats.slice(0, 10).map((s) => (
                <tr key={s.suburb} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
                  <td className="px-3 py-2 font-medium">{s.suburb}</td>
                  <td className="px-3 py-2 text-right font-mono">{formatPriceFull(s.median)}</td>
                  <td className="px-3 py-2 text-right font-mono">{formatNumber(s.count)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
            Bottom 10 Suburbs (min 10 sales)
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fff9e6]">
                <th className="text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Suburb</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Median</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Sales</th>
              </tr>
            </thead>
            <tbody>
              {suburbStats.slice(-10).reverse().map((s) => (
                <tr key={s.suburb} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
                  <td className="px-3 py-2 font-medium">{s.suburb}</td>
                  <td className="px-3 py-2 text-right font-mono">{formatPriceFull(s.median)}</td>
                  <td className="px-3 py-2 text-right font-mono">{formatNumber(s.count)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <Card>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard
            label="Priciest Suburb"
            value={suburbStats[0]?.suburb ?? "–"}
            subtitle={formatPriceFull(suburbStats[0]?.median ?? 0)}
          />
          <StatCard
            label="Most Affordable"
            value={suburbStats[suburbStats.length - 1]?.suburb ?? "–"}
            subtitle={formatPriceFull(suburbStats[suburbStats.length - 1]?.median ?? 0)}
          />
          <StatCard
            label="Price Range"
            value={formatPriceFull((suburbStats[0]?.median ?? 0) - (suburbStats[suburbStats.length - 1]?.median ?? 0))}
            subtitle="Top vs bottom suburb"
          />
          <StatCard
            label="Suburbs (10+ sales)"
            value={formatNumber(suburbStats.length)}
          />
        </div>
      </Card>
    </Section>
  );
};
