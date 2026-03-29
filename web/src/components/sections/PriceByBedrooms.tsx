import { useMemo, useState } from "react";
import Plot from "react-plotly.js";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { Section } from "../layout/Section";
import { PLOTLY_LAYOUT, PLOTLY_CONFIG, CHART_COLORS } from "../../utils/colors";

export const PriceByBedrooms = () => {
  const { data } = useData();
  const [showOutliers, setShowOutliers] = useState(false);
  const [maxBeds, setMaxBeds] = useState(6);

  const traces = useMemo(() => {
    const filtered = data.filter(
      (r) => r.num_bed != null && r.num_bed >= 1 && r.num_bed <= maxBeds
    );
    const beds = [...new Set(filtered.map((r) => r.num_bed!))].sort((a, b) => a - b);
    return beds.map((b, i) => ({
      y: filtered.filter((r) => r.num_bed === b).map((r) => r.price),
      type: "box" as const,
      name: `${b} bed${b > 1 ? "s" : ""}`,
      marker: { color: CHART_COLORS[i % CHART_COLORS.length] },
      boxpoints: showOutliers ? ("outliers" as const) : (false as const),
    }));
  }, [data, showOutliers, maxBeds]);

  return (
    <Section id="bedrooms" title="Price by Bedrooms" number={7}>
      <Card>
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <label className="flex items-center gap-1.5 text-xs text-[#6b6b6b] cursor-pointer">
            <input
              type="checkbox"
              checked={showOutliers}
              onChange={(e) => setShowOutliers(e.target.checked)}
              className="accent-[#b5920a]"
            />
            Show outliers
          </label>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">
              Max bedrooms: {maxBeds}
            </label>
            <input
              type="range"
              min={3}
              max={10}
              value={maxBeds}
              onChange={(e) => setMaxBeds(Number(e.target.value))}
              className="w-24 accent-[#b5920a]"
            />
          </div>
        </div>

        <Plot
          data={traces}
          layout={{
            ...PLOTLY_LAYOUT,
            yaxis: { ...PLOTLY_LAYOUT.yaxis, title: "Price ($)" },
            showlegend: false,
            title: { text: "Price Distribution by Bedroom Count", font: { size: 15 } },
          }}
          config={PLOTLY_CONFIG}
          useResizeHandler
          className="w-full"
          style={{ height: 450 }}
        />

        <p className="text-sm text-[#6b6b6b] mt-3">
          Price increases with bedroom count up to around 5 bedrooms. The largest
          price jump is from 2 to 3 bedrooms, reflecting the premium for
          family-sized homes. Toggle outliers and adjust the bedroom range to explore.
        </p>
      </Card>
    </Section>
  );
};
