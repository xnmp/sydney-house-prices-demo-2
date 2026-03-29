declare module "plotly.js-dist-min" {
  export * from "plotly.js";
  export { default } from "plotly.js";
}

declare module "react-plotly.js" {
  import type { Component } from "react";
  import type Plotly from "plotly.js";

  interface PlotParams {
    data: Plotly.Data[];
    layout?: Partial<Plotly.Layout>;
    config?: Partial<Plotly.Config>;
    style?: React.CSSProperties;
    className?: string;
    useResizeHandler?: boolean;
    onInitialized?: (figure: { data: Plotly.Data[]; layout: Plotly.Layout }) => void;
    onUpdate?: (figure: { data: Plotly.Data[]; layout: Plotly.Layout }) => void;
    onClick?: (event: Plotly.PlotMouseEvent) => void;
    onHover?: (event: Plotly.PlotMouseEvent) => void;
    onSelected?: (event: Plotly.PlotSelectionEvent) => void;
    revision?: number;
  }

  export default class Plot extends Component<PlotParams> {}
}
