export const CBA = {
  gold: "#FFCC00",
  darkGold: "#b5920a",
  cream: "#fff9e6",
  card: "#ffffff",
  text: "#1a1a1a",
  muted: "#6b6b6b",
  border: "#e6d9a8",
  hover: "#fff4cc",
} as const;

export const CHART_COLORS = [
  "#b5920a",
  "#d4a80a",
  "#FFCC00",
  "#e6a817",
  "#c47d0a",
  "#8b6914",
  "#a0522d",
  "#cd853f",
  "#daa520",
  "#f0c040",
  "#b8860b",
  "#d2b48c",
] as const;

export const PLOTLY_LAYOUT = {
  paper_bgcolor: "transparent",
  plot_bgcolor: "#fffdf5",
  font: {
    family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: CBA.text,
    size: 13,
  },
  margin: { t: 40, r: 20, b: 50, l: 60 },
  hoverlabel: {
    bgcolor: CBA.card,
    bordercolor: CBA.border,
    font: { color: CBA.text, size: 12 },
  },
  xaxis: {
    gridcolor: "#f0e8d0",
    zerolinecolor: "#e6d9a8",
  },
  yaxis: {
    gridcolor: "#f0e8d0",
    zerolinecolor: "#e6d9a8",
  },
} as const;

export const PLOTLY_CONFIG = {
  displayModeBar: true,
  displaylogo: false,
  modeBarButtonsToRemove: ["lasso2d", "select2d"] as string[],
  responsive: true,
} as const;
