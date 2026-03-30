import { useMemo, useState } from "react";
import Plot from "../Plot";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { StatCard } from "../layout/StatCard";
import { Section } from "../layout/Section";
import { formatPriceFull, formatPercent, formatR2 } from "../../utils/formatters";
import { PLOTLY_LAYOUT, PLOTLY_CONFIG, CHART_COLORS } from "../../utils/colors";

const FEATURE_LABELS: Record<string, string> = {
  BuildingArea: "Building Area",
  Distance: "Distance from CBD",
  Latitude: "Latitude",
  Longtitude: "Longitude",
  YearBuilt: "Year Built",
  Landsize: "Land Size",
  Rooms: "Rooms",
  region_encoded: "Region",
  type_encoded: "Property Type",
  Bathroom: "Bathrooms",
  building_land_ratio: "Building/Land Ratio",
  Propertycount: "Property Count",
  Bedroom: "Bedrooms",
  sale_year: "Sale Year",
  method_encoded: "Sale Method",
  sale_month: "Sale Month",
  Car: "Car Spaces",
  bed_bath_ratio: "Bed/Bath Ratio",
  rooms_per_car: "Rooms/Car Ratio",
  sale_quarter: "Sale Quarter",
};

export const ModelResults = () => {
  const { modelResults } = useData();
  const [residualMode, setResidualMode] = useState<"absolute" | "percentage">(
    "absolute"
  );

  const residualData = useMemo(() => {
    if (!modelResults) return null;
    const { actuals, predictions } = modelResults;
    return actuals.map((a, i) => ({
      actual: a,
      predicted: predictions[i],
      residual: a - predictions[i],
      pctError: ((a - predictions[i]) / a) * 100,
    }));
  }, [modelResults]);

  if (!modelResults || !residualData) return null;

  const { overall, fold_metrics, error_percentiles, feature_importance } =
    modelResults;

  const fiSorted = [...feature_importance].reverse();

  return (
    <Section id="model-results" title="LightGBM Price Prediction Model" number={9}>
      <Card>
        <p className="text-sm text-[#6b6b6b] mb-4">
          A LightGBM gradient boosting model trained with 5-fold cross-validation,
          predicting <code className="bg-[#fff9e6] px-1 rounded">log1p(price)</code>.
          All metrics reported in original dollar space on out-of-fold predictions.
          Note: only {modelResults.n_samples.toLocaleString()} samples had complete
          feature data (BuildingArea and YearBuilt have high missingness).
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatCard label="R\u00B2 Score" value={formatR2(overall.r2)} />
          <StatCard label="MAE" value={formatPriceFull(overall.mae)} />
          <StatCard label="Median AE" value={formatPriceFull(overall.median_ae)} />
          <StatCard label="RMSE" value={formatPriceFull(overall.rmse)} />
          <StatCard label="MAPE" value={formatPercent(overall.mape)} />
          <StatCard
            label="Samples"
            value={modelResults.n_samples.toLocaleString()}
          />
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
            Cross-Validation Fold Results
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fff9e6]">
                <th className="px-2 py-2 text-xs font-semibold text-[#6b6b6b]">Fold</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-[#6b6b6b]">MAE</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-[#6b6b6b]">RMSE</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-[#6b6b6b]">R\u00B2</th>
                <th className="px-2 py-2 text-right text-xs font-semibold text-[#6b6b6b]">Trees</th>
              </tr>
            </thead>
            <tbody>
              {fold_metrics.map((fm) => (
                <tr key={fm.fold} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
                  <td className="px-2 py-2 text-center font-medium">{fm.fold}</td>
                  <td className="px-2 py-2 text-right font-mono">{formatPriceFull(fm.mae)}</td>
                  <td className="px-2 py-2 text-right font-mono">{formatPriceFull(fm.rmse)}</td>
                  <td className="px-2 py-2 text-right font-mono">{formatR2(fm.r2)}</td>
                  <td className="px-2 py-2 text-right font-mono">{fm.num_trees}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
            Error Percentiles
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fff9e6]">
                <th className="px-3 py-2 text-left text-xs font-semibold text-[#6b6b6b]">Percentile</th>
                <th className="px-3 py-2 text-right text-xs font-semibold text-[#6b6b6b]">Absolute Error</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(error_percentiles).map(([k, v]) => (
                <tr key={k} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
                  <td className="px-3 py-2 font-medium">{k.toUpperCase()}</td>
                  <td className="px-3 py-2 text-right font-mono">{formatPriceFull(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-[#6b6b6b] mt-3">
            50% of predictions within{" "}
            <strong>{formatPriceFull(error_percentiles.p50)}</strong>, 90% within{" "}
            <strong>{formatPriceFull(error_percentiles.p90)}</strong>.
          </p>
        </Card>
      </div>

      <Card>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
          Actual vs Predicted
        </h3>
        <Plot
          data={[
            {
              x: residualData.map((r) => r.actual),
              y: residualData.map((r) => r.predicted),
              type: "scattergl",
              mode: "markers",
              marker: { size: 3, color: CHART_COLORS[0], opacity: 0.25 },
              hovertemplate:
                "Actual: %{x:$,.0f}<br>Predicted: %{y:$,.0f}<extra></extra>",
            },
            {
              x: [0, Math.max(...residualData.map((r) => r.actual)) * 1.05],
              y: [0, Math.max(...residualData.map((r) => r.actual)) * 1.05],
              type: "scatter",
              mode: "lines",
              line: { color: "red", dash: "dash", width: 1 },
              showlegend: false,
              hoverinfo: "skip" as const,
            },
          ]}
          layout={{
            ...PLOTLY_LAYOUT,
            xaxis: { ...PLOTLY_LAYOUT.xaxis, title: "Actual Price ($)" },
            yaxis: { ...PLOTLY_LAYOUT.yaxis, title: "Predicted Price ($)", scaleanchor: "x" },
            showlegend: false,
          }}
          config={PLOTLY_CONFIG}
          useResizeHandler
          className="w-full"
          style={{ height: 500 }}
        />
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b]">
            Residual Analysis
          </h3>
          <div className="flex rounded-lg border border-[#e6d9a8] overflow-hidden">
            {(["absolute", "percentage"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setResidualMode(m)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  residualMode === m
                    ? "bg-[#FFCC00] text-[#1a1a1a]"
                    : "bg-white text-[#6b6b6b] hover:bg-[#fff4cc]"
                }`}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <Plot
            data={[
              {
                x: residualData.map((r) => r.predicted),
                y: residualData.map((r) =>
                  residualMode === "absolute" ? r.residual : r.pctError
                ),
                type: "scattergl",
                mode: "markers",
                marker: { size: 3, color: CHART_COLORS[0], opacity: 0.2 },
                hovertemplate:
                  residualMode === "absolute"
                    ? "Predicted: %{x:$,.0f}<br>Residual: %{y:$,.0f}<extra></extra>"
                    : "Predicted: %{x:$,.0f}<br>Error: %{y:.1f}%<extra></extra>",
              },
            ]}
            layout={{
              ...PLOTLY_LAYOUT,
              xaxis: { ...PLOTLY_LAYOUT.xaxis, title: "Predicted Price ($)" },
              yaxis: {
                ...PLOTLY_LAYOUT.yaxis,
                title:
                  residualMode === "absolute"
                    ? "Residual ($)"
                    : "Percentage Error (%)",
              },
              shapes: [
                {
                  type: "line",
                  x0: 0,
                  x1: 1,
                  xref: "paper",
                  y0: 0,
                  y1: 0,
                  line: { color: "red", dash: "dash", width: 1 },
                },
              ],
            }}
            config={PLOTLY_CONFIG}
            useResizeHandler
            className="w-full"
            style={{ height: 350 }}
          />

          <Plot
            data={[
              {
                x: residualData.map((r) =>
                  residualMode === "absolute" ? r.residual : r.pctError
                ),
                type: "histogram",
                nbinsx: 80,
                marker: {
                  color: CHART_COLORS[2],
                  line: { color: "white", width: 0.5 },
                },
              },
            ]}
            layout={{
              ...PLOTLY_LAYOUT,
              xaxis: {
                ...PLOTLY_LAYOUT.xaxis,
                title:
                  residualMode === "absolute"
                    ? "Residual ($)"
                    : "Percentage Error (%)",
              },
              yaxis: { ...PLOTLY_LAYOUT.yaxis, title: "Count" },
              shapes: [
                {
                  type: "line",
                  x0: 0,
                  x1: 0,
                  y0: 0,
                  y1: 1,
                  yref: "paper",
                  line: { color: "red", dash: "dash", width: 1 },
                },
              ],
            }}
            config={PLOTLY_CONFIG}
            useResizeHandler
            className="w-full"
            style={{ height: 350 }}
          />
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-3">
          Feature Importance (Gain)
        </h3>
        <Plot
          data={[
            {
              y: fiSorted.map(([f]) => FEATURE_LABELS[f] ?? f),
              x: fiSorted.map(([, v]) => v),
              type: "bar",
              orientation: "h",
              marker: { color: CHART_COLORS[0] },
              hovertemplate: "%{y}: %{x:,.0f}<extra></extra>",
            },
          ]}
          layout={{
            ...PLOTLY_LAYOUT,
            margin: { ...PLOTLY_LAYOUT.margin, l: 160 },
            xaxis: { ...PLOTLY_LAYOUT.xaxis, title: "Importance (gain)" },
            title: { text: "LightGBM Feature Importance", font: { size: 15 } },
          }}
          config={PLOTLY_CONFIG}
          useResizeHandler
          className="w-full"
          style={{ height: 550 }}
        />
        <p className="text-sm text-[#6b6b6b] mt-3">
          <strong>Building Area</strong> dominates, followed by distance from CBD
          and geographic coordinates (latitude/longitude). Year built and land size
          also contribute significantly.
        </p>
      </Card>
    </Section>
  );
};
