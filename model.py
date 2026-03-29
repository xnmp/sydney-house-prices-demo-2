import json
import pandas as pd
import numpy as np
import lightgbm as lgb
from sklearn.model_selection import KFold
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from pathlib import Path


def load_and_prepare() -> tuple[pd.DataFrame, pd.Series, list[str]]:
    df = pd.read_csv("data/domain_properties_clean.csv")
    df["date_sold"] = pd.to_datetime(df["date_sold"], dayfirst=True)

    # Feature engineering
    df["sale_year"] = df["date_sold"].dt.year
    df["sale_month"] = df["date_sold"].dt.month
    df["price_per_sqm_suburb"] = df["suburb_median_income"] / df["suburb_sqkm"]
    df["bed_bath_ratio"] = df["num_bed"] / df["num_bath"].replace(0, np.nan)

    # Encode property type
    df["type_encoded"] = df["type"].astype("category").cat.codes

    features = [
        "num_bath", "num_bed", "num_parking", "property_size",
        "suburb_population", "suburb_median_income", "suburb_sqkm",
        "suburb_lat", "suburb_lng", "suburb_elevation",
        "cash_rate", "property_inflation_index", "km_from_cbd",
        "type_encoded", "sale_year", "sale_month",
        "price_per_sqm_suburb", "bed_bath_ratio",
    ]

    # Drop rows with NaN in features or target
    df = df.dropna(subset=features + ["price"])

    X = df[features]
    y = np.log1p(df["price"])  # log-transform target

    return X, y, features


def train_and_evaluate() -> dict:
    X, y, features = load_and_prepare()

    params = {
        "objective": "regression",
        "metric": "mae",
        "learning_rate": 0.05,
        "num_leaves": 63,
        "min_child_samples": 20,
        "subsample": 0.8,
        "colsample_bytree": 0.8,
        "reg_alpha": 0.1,
        "reg_lambda": 0.1,
        "verbose": -1,
        "n_jobs": -1,
    }

    kf = KFold(n_splits=5, shuffle=True, random_state=42)

    oof_preds = np.zeros(len(X))
    fold_metrics = []
    importances = np.zeros(len(features))

    for fold, (train_idx, val_idx) in enumerate(kf.split(X)):
        X_train, X_val = X.iloc[train_idx], X.iloc[val_idx]
        y_train, y_val = y.iloc[train_idx], y.iloc[val_idx]

        train_set = lgb.Dataset(X_train, y_train)
        val_set = lgb.Dataset(X_val, y_val, reference=train_set)

        model = lgb.train(
            params,
            train_set,
            num_boost_round=2000,
            valid_sets=[val_set],
            callbacks=[lgb.early_stopping(50), lgb.log_evaluation(0)],
        )

        preds = model.predict(X_val)
        oof_preds[val_idx] = preds
        importances += model.feature_importance(importance_type="gain")

        # Metrics in original price space
        y_val_price = np.expm1(y_val)
        preds_price = np.expm1(preds)

        fold_metrics.append({
            "fold": fold + 1,
            "mae": mean_absolute_error(y_val_price, preds_price),
            "rmse": np.sqrt(mean_squared_error(y_val_price, preds_price)),
            "r2": r2_score(y_val_price, preds_price),
            "mape": np.mean(np.abs((y_val_price - preds_price) / y_val_price)) * 100,
            "num_trees": model.num_trees(),
        })

    importances /= kf.n_splits
    feature_importance = sorted(
        zip(features, importances), key=lambda x: x[1], reverse=True
    )

    # Overall OOF metrics
    y_price = np.expm1(y)
    oof_price = np.expm1(oof_preds)
    overall = {
        "mae": mean_absolute_error(y_price, oof_price),
        "rmse": np.sqrt(mean_squared_error(y_price, oof_price)),
        "r2": r2_score(y_price, oof_price),
        "mape": np.mean(np.abs((y_price - oof_price) / y_price)) * 100,
        "median_ae": np.median(np.abs(y_price - oof_price)),
    }

    # Residual analysis
    residuals = (y_price - oof_price).values
    abs_errors = np.abs(residuals)
    error_percentiles = {
        f"p{p}": float(np.percentile(abs_errors, p))
        for p in [50, 75, 90, 95, 99]
    }

    results = {
        "params": params,
        "n_samples": len(X),
        "n_features": len(features),
        "fold_metrics": fold_metrics,
        "overall": overall,
        "error_percentiles": error_percentiles,
        "feature_importance": feature_importance,
        "actuals": y_price.tolist(),
        "predictions": oof_price.tolist(),
    }

    Path("model_results.json").write_text(json.dumps(results, indent=2))
    print(f"Samples: {len(X)}")
    print(f"Overall MAE:  ${overall['mae']:,.0f}")
    print(f"Overall RMSE: ${overall['rmse']:,.0f}")
    print(f"Overall R²:   {overall['r2']:.4f}")
    print(f"Overall MAPE: {overall['mape']:.2f}%")
    print(f"Median AE:    ${overall['median_ae']:,.0f}")
    print()
    print("Feature importance (gain):")
    for feat, imp in feature_importance:
        print(f"  {feat:30s} {imp:,.0f}")
    print()
    for fm in fold_metrics:
        print(f"  Fold {fm['fold']}: MAE=${fm['mae']:,.0f}  RMSE=${fm['rmse']:,.0f}  R²={fm['r2']:.4f}  trees={fm['num_trees']}")
    print(f"\nResults saved to model_results.json")

    return results


if __name__ == "__main__":
    train_and_evaluate()
