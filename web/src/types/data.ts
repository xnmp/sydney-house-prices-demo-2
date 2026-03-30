export interface PropertyRow {
  Suburb: string;
  Address: string;
  Rooms: number;
  Type: string;
  Method: string;
  SellerG: string;
  Date: Date;
  Distance: number | null;
  Postcode: number | null;
  Bedroom: number | null;
  Bathroom: number | null;
  Car: number | null;
  Landsize: number | null;
  BuildingArea: number | null;
  YearBuilt: number | null;
  CouncilArea: string;
  Latitude: number | null;
  Longtitude: number | null;
  Regionname: string;
  Propertycount: number | null;
  ParkingArea: string;
  Price: number;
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
