import { useMemo, useState } from "react";
import Plot from "../Plot";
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
      const arr = map.get(r.Suburb) ?? [];
      arr.push(r.Price);
      map.set(r.Suburb, arr);
    }
    return [...map.entries()]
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
  }, [data]);

  const filteredData = useMemo(
    () => (showOutliers ? data : data.filter((r) => r.Price <= 5_000_000)),
    [data, showOutliers]
  );

  const geoData = useMemo(
    () => data.filter((r) => r.Latitude != null && r.Longtitude != null),
    [data]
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
                x: filteredData.filter((r) => r.Distance != null).map((r) => r.Distance),
                y: filteredData.filter((r) => r.Distance != null).map((r) => r.Price),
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
                x: geoData.map((r) => r.Longtitude),
                y: geoData.map((r) => r.Latitude),
                type: "scattergl",
                mode: "markers",
                marker: {
                  size: 4,
                  color: geoData.map((r) => Math.log10(r.Price)),
                  colorscale: "YlOrBr",
                  colorbar: { title: "log\u2081\u2080($)", thickness: 15 },
                  opacity: 0.4,
                },
                text: geoData.map(
                  (r) => `${r.Suburb}<br>${formatPriceFull(r.Price)}`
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
            value={suburbStats[0]?.suburb ?? "\u2013"}
            subtitle={formatPriceFull(suburbStats[0]?.median ?? 0)}
          />
          <StatCard
            label="Most Affordable"
            value={suburbStats[suburbStats.length - 1]?.suburb ?? "\u2013"}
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
