import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { StatCard } from "../layout/StatCard";
import { Section } from "../layout/Section";
import { formatPriceFull, formatPercent } from "../../utils/formatters";
import { PLOTLY_LAYOUT, PLOTLY_CONFIG, CHART_COLORS } from "../../utils/colors";
import { GROUP_BY_OPTIONS } from "../../utils/dataTransforms";

export const PriceDistribution = () => {
  const { data } = useData();
  const [groupByKey, setGroupByKey] = useState("none");
  const [barMode, setBarMode] = useState<"stack" | "overlay">("stack");
  const [logScale, setLogScale] = useState(false);
  const [binCount, setBinCount] = useState(60);

  const stats = useMemo(() => {
    const prices = data.map((r) => r.price).sort((a, b) => a - b);
    const n = prices.length;
    const mean = prices.reduce((a, b) => a + b, 0) / n;
    const median = prices[Math.floor(n / 2)];
    const std = Math.sqrt(
      prices.reduce((a, v) => a + (v - mean) ** 2, 0) / n
    );
    const skew =
      prices.reduce((a, v) => a + ((v - mean) / std) ** 3, 0) / n;
    return { mean, median, std, min: prices[0], max: prices[n - 1], skew };
  }, [data]);

  const groupOption = GROUP_BY_OPTIONS.find((o) => o.key === groupByKey)!;
  const traces = useMemo(() => {
    const groups = groupOption.getGroups(data);
    const prices = logScale
      ? data.map((r) => Math.log10(r.price))
      : data.map((r) => r.price);

    if (groupByKey === "none") {
      return [
        {
          x: prices,
          type: "histogram" as const,
          nbinsx: binCount,
          marker: { color: CHART_COLORS[0], line: { color: "white", width: 0.5 } },
          name: "All",
          opacity: 0.85,
        },
      ];
    }

    const unique = [...new Set(groups)].sort();
    return unique.map((g, i) => ({
      x: prices.filter((_, idx) => groups[idx] === g),
      type: "histogram" as const,
      nbinsx: binCount,
      name: g,
      marker: {
        color: CHART_COLORS[i % CHART_COLORS.length],
        line: { color: "white", width: 0.3 },
      },
      opacity: barMode === "overlay" ? 0.6 : 0.85,
    }));
  }, [data, groupByKey, groupOption, logScale, binCount, barMode]);

  return (
    <Section id="price-distribution" title="Price Distribution" number={3}>
      <Card>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          <StatCard label="Median" value={formatPriceFull(stats.median)} />
          <StatCard label="Mean" value={formatPriceFull(stats.mean)} />
          <StatCard label="Std Dev" value={formatPriceFull(stats.std)} />
          <StatCard label="Min" value={formatPriceFull(stats.min)} />
          <StatCard label="Max" value={formatPriceFull(stats.max)} />
          <StatCard label="Skewness" value={stats.skew.toFixed(2)} />
        </div>
      </Card>

      <Card>
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">
              Group by
            </label>
            <select
              value={groupByKey}
              onChange={(e) => setGroupByKey(e.target.value)}
              className="border border-[#e6d9a8] rounded-lg px-3 py-1.5 text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-[#FFCC00] focus:border-[#FFCC00]
                         cursor-pointer hover:border-[#b5920a] transition-colors"
            >
              {GROUP_BY_OPTIONS.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          {groupByKey !== "none" && (
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">
                Mode
              </label>
              <div className="flex rounded-lg border border-[#e6d9a8] overflow-hidden">
                {(["stack", "overlay"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setBarMode(m)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      barMode === m
                        ? "bg-[#FFCC00] text-[#1a1a1a]"
                        : "bg-white text-[#6b6b6b] hover:bg-[#fff4cc]"
                    }`}
                  >
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">
              Scale
            </label>
            <div className="flex rounded-lg border border-[#e6d9a8] overflow-hidden">
              {([false, true] as const).map((log) => (
                <button
                  key={String(log)}
                  onClick={() => setLogScale(log)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    logScale === log
                      ? "bg-[#FFCC00] text-[#1a1a1a]"
                      : "bg-white text-[#6b6b6b] hover:bg-[#fff4cc]"
                  }`}
                >
                  {log ? "Log₁₀" : "Linear"}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">
              Bins: {binCount}
            </label>
            <input
              type="range"
              min={20}
              max={150}
              value={binCount}
              onChange={(e) => setBinCount(Number(e.target.value))}
              className="w-24 accent-[#b5920a]"
            />
          </div>
        </div>

        <Plot
          data={traces}
          layout={{
            ...PLOTLY_LAYOUT,
            barmode: barMode,
            xaxis: {
              ...PLOTLY_LAYOUT.xaxis,
              title: logScale ? "log₁₀(Price)" : "Price ($)",
            },
            yaxis: { ...PLOTLY_LAYOUT.yaxis, title: "Count" },
            showlegend: groupByKey !== "none",
            legend: { orientation: "h", y: -0.15 },
          }}
          config={PLOTLY_CONFIG}
          useResizeHandler
          className="w-full"
          style={{ height: 450 }}
        />

        <p className="text-sm text-[#6b6b6b] mt-3">
          Prices are heavily right-skewed (skew = {stats.skew.toFixed(2)}).
          The mean ({formatPriceFull(stats.mean)}) exceeds the median (
          {formatPriceFull(stats.median)}) by{" "}
          {formatPercent(((stats.mean - stats.median) / stats.median) * 100)},
          pulled up by high-value properties. Use the <strong>Group by</strong>{" "}
          dropdown to explore how price distributions vary across categories.
        </p>
      </Card>
    </Section>
  );
};
