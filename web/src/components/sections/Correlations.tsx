import { useMemo } from "react";
import Plot from "react-plotly.js";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { Section } from "../layout/Section";
import { PLOTLY_LAYOUT, PLOTLY_CONFIG } from "../../utils/colors";
import { computeCorrelationMatrix } from "../../utils/dataTransforms";

const NUMERIC_COLS = [
  "price",
  "num_bath",
  "num_bed",
  "num_parking",
  "property_size",
  "suburb_population",
  "suburb_median_income",
  "suburb_sqkm",
  "suburb_lat",
  "suburb_lng",
  "suburb_elevation",
  "cash_rate",
  "property_inflation_index",
  "km_from_cbd",
];

export const Correlations = () => {
  const { data } = useData();

  const { matrix, corrWithPrice } = useMemo(() => {
    const result = computeCorrelationMatrix(data, NUMERIC_COLS);
    const priceIdx = NUMERIC_COLS.indexOf("price");
    const corrWithPrice = NUMERIC_COLS.filter((_, i) => i !== priceIdx)
      .map((col, i) => ({
        col,
        corr: result.matrix[priceIdx][i >= priceIdx ? i + 1 : i],
      }))
      .sort((a, b) => Math.abs(b.corr) - Math.abs(a.corr));
    return { matrix: result.matrix, corrWithPrice };
  }, [data]);

  return (
    <Section id="correlations" title="Feature Correlations" number={8}>
      <Card>
        <Plot
          data={[
            {
              z: matrix,
              x: NUMERIC_COLS,
              y: NUMERIC_COLS,
              type: "heatmap",
              colorscale: "RdBu",
              reversescale: true,
              zmid: 0,
              zmin: -1,
              zmax: 1,
              text: matrix.map((row) => row.map((v) => v.toFixed(2))),
              texttemplate: "%{text}",
              textfont: { size: 9 },
              hovertemplate:
                "%{x} vs %{y}<br>r = %{z:.3f}<extra></extra>",
            },
          ]}
          layout={{
            ...PLOTLY_LAYOUT,
            title: { text: "Correlation Heatmap", font: { size: 15 } },
            margin: { t: 40, r: 20, b: 120, l: 140 },
            xaxis: { ...PLOTLY_LAYOUT.xaxis, tickangle: -45 },
          }}
          config={PLOTLY_CONFIG}
          useResizeHandler
          className="w-full"
          style={{ height: 550 }}
        />
      </Card>

      <Card>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
          Correlation with Price
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fff9e6]">
                <th className="text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Feature</th>
                <th className="text-right px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Correlation</th>
                <th className="text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">Strength</th>
              </tr>
            </thead>
            <tbody>
              {corrWithPrice.map(({ col, corr }) => (
                <tr key={col} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
                  <td className="px-3 py-2 font-mono text-sm">{col}</td>
                  <td className="px-3 py-2 text-right font-mono">
                    <span className={corr >= 0 ? "text-green-700" : "text-red-700"}>
                      {corr >= 0 ? "+" : ""}
                      {corr.toFixed(3)}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${corr >= 0 ? "bg-green-500" : "bg-red-500"}`}
                          style={{ width: `${Math.abs(corr) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Section>
  );
};
