export interface PropertyRow {
  price: number;
  date_sold: Date;
  suburb: string;
  num_bath: number | null;
  num_bed: number | null;
  num_parking: number;
  property_size: number | null;
  type: string;
  suburb_population: number;
  suburb_median_income: number;
  suburb_sqkm: number;
  suburb_lat: number;
  suburb_lng: number;
  suburb_elevation: number;
  cash_rate: number;
  property_inflation_index: number;
  km_from_cbd: number;
}

export interface FoldMetric {
  fold: number;
  mae: number;
  rmse: number;
  r2: number;
  mape: number;
  num_trees: number;
}

export interface ModelResults {
  params: Record<string, unknown>;
  n_samples: number;
  n_features: number;
  fold_metrics: FoldMetric[];
  overall: {
    mae: number;
    rmse: number;
    r2: number;
    mape: number;
    median_ae: number;
  };
  error_percentiles: Record<string, number>;
  feature_importance: [string, number][];
  actuals: number[];
  predictions: number[];
}
