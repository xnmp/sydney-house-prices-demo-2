import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { Section } from "../layout/Section";
import { PLOTLY_LAYOUT, PLOTLY_CONFIG, CHART_COLORS } from "../../utils/colors";

const monthKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

export const PriceTrends = () => {
  const { data } = useData();
  const [metric, setMetric] = useState<"median" | "mean">("median");

  const { months, prices, volumes } = useMemo(() => {
    const buckets = new Map<string, number[]>();
    for (const r of data) {
      const key = monthKey(r.date_sold);
      const arr = buckets.get(key) ?? [];
      arr.push(r.price);
      buckets.set(key, arr);
    }
    const sorted = [...buckets.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    return {
      months: sorted.map(([k]) => k + "-15"),
      prices: sorted.map(([, p]) => {
        const s = [...p].sort((a, b) => a - b);
        return metric === "median"
          ? s[Math.floor(s.length / 2)]
          : p.reduce((a, b) => a + b, 0) / p.length;
      }),
      volumes: sorted.map(([, p]) => p.length),
    };
  }, [data, metric]);

  return (
    <Section id="price-trends" title="Price Trends Over Time" number={5}>
      <Card>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">
              Metric
            </label>
            <div className="flex rounded-lg border border-[#e6d9a8] overflow-hidden">
              {(["median", "mean"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMetric(m)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    metric === m
                      ? "bg-[#FFCC00] text-[#1a1a1a]"
                      : "bg-white text-[#6b6b6b] hover:bg-[#fff4cc]"
                  }`}
                >
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Plot
          data={[
            {
              x: months,
              y: prices,
              type: "scatter",
              mode: "lines+markers",
              marker: { size: 4, color: CHART_COLORS[0] },
              line: { color: CHART_COLORS[0], width: 2 },
              name: `${metric.charAt(0).toUpperCase() + metric.slice(1)} Price`,
              hovertemplate: "%{x|%b %Y}<br>%{y:$,.0f}<extra></extra>",
            },
          ]}
          layout={{
            ...PLOTLY_LAYOUT,
            xaxis: {
              ...PLOTLY_LAYOUT.xaxis,
              rangeslider: { visible: true },
              type: "date",
            },
            yaxis: { ...PLOTLY_LAYOUT.yaxis, title: `${metric.charAt(0).toUpperCase() + metric.slice(1)} Price ($)` },
            title: { text: `Monthly ${metric.charAt(0).toUpperCase() + metric.slice(1)} Sale Price`, font: { size: 15 } },
          }}
          config={PLOTLY_CONFIG}
          useResizeHandler
          className="w-full"
          style={{ height: 400 }}
        />
      </Card>

      <Card>
        <Plot
          data={[
            {
              x: months,
              y: volumes,
              type: "bar",
              marker: { color: CHART_COLORS[2] },
              hovertemplate: "%{x|%b %Y}: %{y} sales<extra></extra>",
            },
          ]}
          layout={{
            ...PLOTLY_LAYOUT,
            xaxis: {
              ...PLOTLY_LAYOUT.xaxis,
              rangeslider: { visible: true },
              type: "date",
            },
            yaxis: { ...PLOTLY_LAYOUT.yaxis, title: "Number of Sales" },
            title: { text: "Monthly Sales Volume", font: { size: 15 } },
          }}
          config={PLOTLY_CONFIG}
          useResizeHandler
          className="w-full"
          style={{ height: 350 }}
        />
        <p className="text-sm text-[#6b6b6b] mt-3">
          Drag the range slider to zoom into specific time periods. Median prices
          accelerated from mid-2020 onward, coinciding with historically low cash rates
          during COVID-19. Volume peaked in late 2021 before rate hikes began.
        </p>
      </Card>
    </Section>
  );
};
