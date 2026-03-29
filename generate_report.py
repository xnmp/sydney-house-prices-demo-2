import json

import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
import base64
from io import BytesIO
from pathlib import Path


def fig_to_base64(fig: plt.Figure) -> str:
    buf = BytesIO()
    fig.savefig(buf, format="png", dpi=150, bbox_inches="tight")
    plt.close(fig)
    buf.seek(0)
    return base64.b64encode(buf.read()).decode("utf-8")


def make_chart_price_distribution(df: pd.DataFrame) -> str:
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    axes[0].hist(df["price"], bins=80, edgecolor="white", color="#b5920a")
    axes[0].set_title("Price Distribution")
    axes[0].set_xlabel("Price ($)")
    axes[0].set_ylabel("Count")
    axes[1].hist(np.log10(df["price"]), bins=80, edgecolor="white", color="#b5920a")
    axes[1].set_title("Price Distribution (log₁₀)")
    axes[1].set_xlabel("log₁₀(Price)")
    axes[1].set_ylabel("Count")
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_price_by_type(df: pd.DataFrame) -> str:
    type_med = df.groupby("type")["price"].median().sort_values(ascending=True)
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.barh(type_med.index, type_med.values, color="#b5920a")
    ax.set_xlabel("Median Price ($)")
    ax.set_title("Median Price by Property Type")
    ax.xaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x:,.0f}"))
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_price_over_time(df: pd.DataFrame) -> str:
    monthly = df.set_index("date_sold").resample("ME")["price"].median()
    fig, ax = plt.subplots(figsize=(12, 5))
    monthly.plot(ax=ax, marker="o", markersize=3, color="#b5920a")
    ax.set_title("Median Sale Price Over Time (Monthly)")
    ax.set_ylabel("Median Price ($)")
    ax.set_xlabel("")
    ax.yaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x:,.0f}"))
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_correlation(df: pd.DataFrame) -> str:
    numeric_cols = df.select_dtypes(include="number").columns
    fig, ax = plt.subplots(figsize=(12, 10))
    sns.heatmap(df[numeric_cols].corr(), annot=True, fmt=".2f", cmap="RdBu_r", center=0, ax=ax)
    ax.set_title("Correlation Heatmap")
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_price_vs_cbd(df: pd.DataFrame) -> str:
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.scatter(df["km_from_cbd"], df["price"], alpha=0.15, s=8, color="#b5920a")
    ax.set_xlabel("Distance from CBD (km)")
    ax.set_ylabel("Price ($)")
    ax.set_title("Price vs Distance from CBD")
    ax.yaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x:,.0f}"))
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_price_by_beds(df: pd.DataFrame) -> str:
    subset = df[df["num_bed"].between(1, 6)]
    fig, ax = plt.subplots(figsize=(10, 5))
    subset.boxplot(column="price", by="num_bed", ax=ax, showfliers=False)
    ax.set_title("Price by Number of Bedrooms (outliers hidden)")
    ax.set_ylabel("Price ($)")
    ax.set_xlabel("Bedrooms")
    ax.yaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x:,.0f}"))
    fig.suptitle("")
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_geographic(df: pd.DataFrame) -> str:
    fig, ax = plt.subplots(figsize=(10, 10))
    sc = ax.scatter(
        df["suburb_lng"], df["suburb_lat"], c=df["price"],
        cmap="RdYlGn_r", alpha=0.3, s=8,
        norm=matplotlib.colors.LogNorm(),
    )
    cbar = fig.colorbar(sc, label="Price ($)", shrink=0.7)
    cbar.ax.yaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x:,.0f}"))
    ax.set_xlabel("Longitude")
    ax.set_ylabel("Latitude")
    ax.set_title("Geographic Price Distribution")
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_sales_volume(df: pd.DataFrame) -> str:
    monthly_vol = df.set_index("date_sold").resample("ME")["price"].count()
    fig, ax = plt.subplots(figsize=(12, 5))
    ax.bar(monthly_vol.index, monthly_vol.values, width=25, color="#b5920a")
    ax.set_title("Monthly Sales Volume")
    ax.set_ylabel("Number of Sales")
    ax.set_xlabel("")
    fig.autofmt_xdate()
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_actual_vs_predicted(results: dict) -> str:
    actuals = np.array(results["actuals"])
    preds = np.array(results["predictions"])
    fig, ax = plt.subplots(figsize=(8, 8))
    ax.scatter(actuals, preds, alpha=0.1, s=6, color="#b5920a")
    lim_max = max(actuals.max(), preds.max()) * 1.05
    ax.plot([0, lim_max], [0, lim_max], "r--", linewidth=1, label="Perfect prediction")
    ax.set_xlabel("Actual Price ($)")
    ax.set_ylabel("Predicted Price ($)")
    ax.set_title("Actual vs Predicted Price")
    ax.set_xlim(0, lim_max)
    ax.set_ylim(0, lim_max)
    ax.set_aspect("equal")
    ax.legend()
    fmt = plt.FuncFormatter(lambda x, _: f"${x/1e6:.1f}M")
    ax.xaxis.set_major_formatter(fmt)
    ax.yaxis.set_major_formatter(fmt)
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_residuals(results: dict) -> str:
    actuals = np.array(results["actuals"])
    preds = np.array(results["predictions"])
    residuals = actuals - preds
    pct_error = residuals / actuals * 100

    fig, axes = plt.subplots(1, 2, figsize=(14, 5))

    axes[0].scatter(preds, residuals, alpha=0.1, s=6, color="#b5920a")
    axes[0].axhline(0, color="red", linestyle="--", linewidth=1)
    axes[0].set_xlabel("Predicted Price ($)")
    axes[0].set_ylabel("Residual ($)")
    axes[0].set_title("Residuals vs Predicted")
    axes[0].xaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x/1e6:.1f}M"))
    axes[0].yaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x/1e6:.1f}M"))

    axes[1].hist(pct_error, bins=80, edgecolor="white", color="#b5920a")
    axes[1].axvline(0, color="red", linestyle="--", linewidth=1)
    axes[1].set_xlabel("Percentage Error (%)")
    axes[1].set_ylabel("Count")
    axes[1].set_title("Error Distribution")

    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_feature_importance(results: dict) -> str:
    fi = results["feature_importance"]
    names = [x[0] for x in fi]
    values = [x[1] for x in fi]
    fig, ax = plt.subplots(figsize=(10, 7))
    ax.barh(names[::-1], values[::-1], color="#b5920a")
    ax.set_xlabel("Importance (gain)")
    ax.set_title("Feature Importance (LightGBM)")
    fig.tight_layout()
    return fig_to_base64(fig)


def build_report(df_raw: pd.DataFrame, df_clean: pd.DataFrame, model_results: dict | None = None) -> str:
    sns.set_theme(style="whitegrid")

    # Stats from clean data
    price = df_clean["price"]
    type_counts = df_clean["type"].value_counts()
    type_median = df_clean.groupby("type")["price"].median().sort_values(ascending=False)
    suburb_stats = df_clean.groupby("suburb")["price"].agg(["median", "count"])
    suburb_stats = suburb_stats[suburb_stats["count"] >= 10].sort_values("median", ascending=False)
    top_suburbs = suburb_stats.head(10)
    bottom_suburbs = suburb_stats.tail(10).sort_values("median", ascending=True)
    numeric_cols = df_clean.select_dtypes(include="number").columns
    corr_price = df_clean[numeric_cols].corr()["price"].drop("price").sort_values(ascending=False)

    # Generate charts
    charts = {
        "price_dist": make_chart_price_distribution(df_clean),
        "price_type": make_chart_price_by_type(df_clean),
        "price_time": make_chart_price_over_time(df_clean),
        "correlation": make_chart_correlation(df_clean),
        "price_cbd": make_chart_price_vs_cbd(df_clean),
        "price_beds": make_chart_price_by_beds(df_clean),
        "geographic": make_chart_geographic(df_clean),
        "volume": make_chart_sales_volume(df_clean),
    }

    if model_results:
        charts["actual_vs_pred"] = make_chart_actual_vs_predicted(model_results)
        charts["residuals"] = make_chart_residuals(model_results)
        charts["feat_importance"] = make_chart_feature_importance(model_results)

    def fmt_price(v: float) -> str:
        return f"${v:,.0f}"

    def table_rows(series: pd.Series, fmt=str) -> str:
        return "\n".join(
            f"<tr><td>{idx}</td><td>{fmt(val)}</td></tr>" for idx, val in series.items()
        )

    def suburb_table_rows(frame: pd.DataFrame) -> str:
        return "\n".join(
            f"<tr><td>{idx}</td><td>{fmt_price(row['median'])}</td><td>{int(row['count'])}</td></tr>"
            for idx, row in frame.iterrows()
        )

    def corr_table_rows(series: pd.Series) -> str:
        return "\n".join(
            f"<tr><td>{idx}</td><td>{val:+.3f}</td></tr>" for idx, val in series.items()
        )

    rows_removed = len(df_raw) - len(df_clean)
    nans = df_clean.isnull().sum()
    nans = nans[nans > 0]
    cleaning_nan_rows = "\n".join(
        f"<tr><td><code>{col}</code></td><td>{cnt}</td><td>{cnt/len(df_clean)*100:.1f}%</td></tr>"
        for col, cnt in nans.items()
    )

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sydney House Prices - EDA Report</title>
<style>
  :root {{
    --bg: #fff9e6;
    --card: #ffffff;
    --accent: #b5920a;
    --accent-bright: #ffcc00;
    --text: #1a1a1a;
    --muted: #6b6b6b;
    --border: #e6d9a8;
  }}
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  body {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
  }}
  .container {{ max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }}
  h1 {{
    font-size: 2rem;
    margin-bottom: 0.25rem;
  }}
  .subtitle {{
    color: var(--muted);
    margin-bottom: 2rem;
    font-size: 0.95rem;
  }}
  h2 {{
    font-size: 1.35rem;
    margin: 2.5rem 0 1rem;
    padding-bottom: 0.4rem;
    border-bottom: 2px solid var(--accent);
  }}
  h3 {{
    font-size: 1.1rem;
    margin: 1.5rem 0 0.5rem;
  }}
  .card {{
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }}
  .stats-grid {{
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    margin-bottom: 1rem;
  }}
  .stat-box {{
    background: var(--bg);
    border-radius: 6px;
    padding: 1rem;
    text-align: center;
  }}
  .stat-box .label {{
    font-size: 0.8rem;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }}
  .stat-box .value {{
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--accent);
  }}
  .chart {{ text-align: center; margin: 1rem 0; }}
  .chart img {{ max-width: 100%; height: auto; border-radius: 4px; }}
  table {{
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
    margin: 0.5rem 0;
  }}
  th, td {{
    padding: 0.5rem 0.75rem;
    text-align: left;
    border-bottom: 1px solid var(--border);
  }}
  th {{
    background: var(--bg);
    font-weight: 600;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: var(--muted);
  }}
  tr:hover {{ background: #fff4cc; }}
  .two-col {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }}
  @media (max-width: 768px) {{
    .two-col {{ grid-template-columns: 1fr; }}
  }}
  .badge {{
    display: inline-block;
    padding: 0.15rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 600;
  }}
  .badge-pos {{ background: #d4edda; color: #155724; }}
  .badge-neg {{ background: #f8d7da; color: #721c24; }}
  .finding {{
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--border);
  }}
  .finding:last-child {{ border-bottom: none; }}
  footer {{
    text-align: center;
    color: var(--muted);
    font-size: 0.8rem;
    margin-top: 3rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
  }}
</style>
</head>
<body>
<div class="container">

<h1>Sydney House Prices</h1>
<p class="subtitle">Exploratory Data Analysis Report &mdash; Domain Properties Dataset</p>

<!-- ────────────── Overview ────────────── -->
<h2>1. Dataset Overview</h2>
<div class="card">
  <div class="stats-grid">
    <div class="stat-box">
      <div class="label">Total Sales</div>
      <div class="value">{len(df_clean):,}</div>
    </div>
    <div class="stat-box">
      <div class="label">Features</div>
      <div class="value">{df_clean.shape[1]}</div>
    </div>
    <div class="stat-box">
      <div class="label">Suburbs</div>
      <div class="value">{df_clean['suburb'].nunique()}</div>
    </div>
    <div class="stat-box">
      <div class="label">Date Range</div>
      <div class="value" style="font-size:1rem">{df_clean['date_sold'].min().strftime('%b %Y')} &ndash; {df_clean['date_sold'].max().strftime('%b %Y')}</div>
    </div>
    <div class="stat-box">
      <div class="label">Property Types</div>
      <div class="value">{df_clean['type'].nunique()}</div>
    </div>
  </div>
  <p>The dataset contains residential property sales across the greater Sydney region, sourced from Domain.
     Each record includes sale price, property attributes (bedrooms, bathrooms, parking, lot size),
     suburb demographics (population, median income, area), geographic coordinates, and macroeconomic indicators
     (cash rate, property inflation index).</p>
</div>

<!-- ────────────── Data Cleaning ────────────── -->
<h2>2. Data Cleaning</h2>
<div class="card">
  <p>The raw dataset contained <strong>{len(df_raw):,}</strong> rows. After cleaning, <strong>{len(df_clean):,}</strong> rows remain
     (<strong>{rows_removed}</strong> removed, {rows_removed/len(df_raw)*100:.1f}%).</p>
  <h3>Issues Addressed</h3>
  <table>
    <thead><tr><th>Issue</th><th>Action</th><th>Rows Affected</th></tr></thead>
    <tbody>
      <tr><td>Property size &lt; 20 sqm</td><td>Removed</td><td>2</td></tr>
      <tr><td>Multi-dwelling entries (bed&gt;10, bath&gt;10, parking&gt;15)</td><td>Removed</td><td>52</td></tr>
      <tr><td>Duplicate sales (same price/date/suburb/bed/bath/size/type)</td><td>Removed (kept first)</td><td>30</td></tr>
      <tr><td>Residential properties with 0 bedrooms</td><td>Recoded to NaN</td><td>21</td></tr>
      <tr><td>Residential properties with 0 bathrooms</td><td>Recoded to NaN</td><td>44</td></tr>
      <tr><td>Oversized apartment/townhouse lots (&gt;5000 sqm)</td><td>Size set to NaN</td><td>3</td></tr>
    </tbody>
  </table>
  <h3>Remaining Missing Values</h3>
  <table>
    <thead><tr><th>Column</th><th>Count</th><th>%</th></tr></thead>
    <tbody>{cleaning_nan_rows}</tbody>
  </table>
</div>

<!-- ────────────── Price Distribution ────────────── -->
<h2>3. Price Distribution</h2>
<div class="card">
  <div class="stats-grid">
    <div class="stat-box">
      <div class="label">Median</div>
      <div class="value">{fmt_price(price.median())}</div>
    </div>
    <div class="stat-box">
      <div class="label">Mean</div>
      <div class="value">{fmt_price(price.mean())}</div>
    </div>
    <div class="stat-box">
      <div class="label">Std Dev</div>
      <div class="value">{fmt_price(price.std())}</div>
    </div>
    <div class="stat-box">
      <div class="label">Min</div>
      <div class="value">{fmt_price(price.min())}</div>
    </div>
    <div class="stat-box">
      <div class="label">Max</div>
      <div class="value">{fmt_price(price.max())}</div>
    </div>
    <div class="stat-box">
      <div class="label">Skewness</div>
      <div class="value">{price.skew():.2f}</div>
    </div>
  </div>
  <div class="chart"><img src="data:image/png;base64,{charts['price_dist']}" alt="Price distribution"></div>
  <p>Prices are heavily right-skewed. The log-transformed distribution is approximately normal,
     confirming a <strong>log-normal</strong> pattern typical of real estate markets.
     The mean ({fmt_price(price.mean())}) substantially exceeds the median ({fmt_price(price.median())}),
     pulled up by high-value properties.</p>
</div>

<!-- ────────────── Property Types ────────────── -->
<h2>4. Property Types</h2>
<div class="card">
  <div class="two-col">
    <div>
      <h3>Sales by Type</h3>
      <table>
        <thead><tr><th>Type</th><th>Count</th></tr></thead>
        <tbody>{table_rows(type_counts)}</tbody>
      </table>
    </div>
    <div>
      <h3>Median Price by Type</h3>
      <table>
        <thead><tr><th>Type</th><th>Median Price</th></tr></thead>
        <tbody>{table_rows(type_median, fmt_price)}</tbody>
      </table>
    </div>
  </div>
  <div class="chart"><img src="data:image/png;base64,{charts['price_type']}" alt="Price by type"></div>
  <p>Houses dominate the dataset ({type_counts.iloc[0]:,} sales, {type_counts.iloc[0]/len(df_clean)*100:.0f}%).
     Vacant land and studios are the most affordable, while terraces, acreage, and development sites
     command the highest median prices.</p>
</div>

<!-- ────────────── Price Over Time ────────────── -->
<h2>5. Price Trends Over Time</h2>
<div class="card">
  <div class="chart"><img src="data:image/png;base64,{charts['price_time']}" alt="Price over time"></div>
  <div class="chart"><img src="data:image/png;base64,{charts['volume']}" alt="Sales volume"></div>
  <p>Median prices show an overall upward trajectory from 2016 to 2022, with a notable acceleration
     from mid-2020 onward &mdash; coinciding with historically low cash rates during the COVID-19 period.
     Sales volume peaked in late 2021 before declining sharply as rate hikes began.</p>
</div>

<!-- ────────────── Geographic ────────────── -->
<h2>6. Geographic Patterns</h2>
<div class="card">
  <div class="two-col">
    <div class="chart"><img src="data:image/png;base64,{charts['price_cbd']}" alt="Price vs CBD distance"></div>
    <div class="chart"><img src="data:image/png;base64,{charts['geographic']}" alt="Geographic distribution"></div>
  </div>
  <p>There is a strong inverse relationship between distance from CBD and price (r = {corr_price['km_from_cbd']:+.2f}).
     Properties within 20 km of the CBD show the widest price range and highest values.
     The geographic scatter reveals a premium cluster around the lower north shore, eastern suburbs, and northern beaches.</p>

  <div class="two-col">
    <div>
      <h3>Top 10 Suburbs (min 10 sales)</h3>
      <table>
        <thead><tr><th>Suburb</th><th>Median Price</th><th>Sales</th></tr></thead>
        <tbody>{suburb_table_rows(top_suburbs)}</tbody>
      </table>
    </div>
    <div>
      <h3>Bottom 10 Suburbs (min 10 sales)</h3>
      <table>
        <thead><tr><th>Suburb</th><th>Median Price</th><th>Sales</th></tr></thead>
        <tbody>{suburb_table_rows(bottom_suburbs)}</tbody>
      </table>
    </div>
  </div>
</div>

<!-- ────────────── Bedrooms ────────────── -->
<h2>7. Price by Bedrooms</h2>
<div class="card">
  <div class="chart"><img src="data:image/png;base64,{charts['price_beds']}" alt="Price by bedrooms"></div>
  <p>Price increases with bedroom count up to around 5 bedrooms, after which the relationship flattens.
     The largest price jump is from 2 to 3 bedrooms, reflecting the premium for family-sized homes.</p>
</div>

<!-- ────────────── Correlations ────────────── -->
<h2>8. Feature Correlations</h2>
<div class="card">
  <div class="chart"><img src="data:image/png;base64,{charts['correlation']}" alt="Correlation heatmap"></div>
  <h3>Correlation with Price</h3>
  <table>
    <thead><tr><th>Feature</th><th>Correlation</th></tr></thead>
    <tbody>{corr_table_rows(corr_price)}</tbody>
  </table>
  <h3>Key Observations</h3>
  <div class="finding"><strong>Strongest positive drivers:</strong> number of bathrooms (+0.40), suburb median income (+0.37), number of bedrooms (+0.31)</div>
  <div class="finding"><strong>Strongest negative driver:</strong> distance from CBD (-0.36) &mdash; the single most important location feature</div>
  <div class="finding"><strong>Macroeconomic signal:</strong> cash rate (-0.24) and property inflation index (+0.23) reflect the rate-cut-driven boom</div>
  <div class="finding"><strong>Multicollinearity:</strong> bed/bath/parking are intercorrelated (0.54&ndash;0.79); cash_rate and inflation_index are near-redundant (r = -0.77); lat/lng overlap with km_from_cbd</div>
</div>

<!-- ────────────── Model Results ────────────── -->
{"" if not model_results else f'''
<h2>9. LightGBM Price Prediction Model</h2>
<div class="card">
  <p>A LightGBM gradient boosting model was trained to predict property prices using 5-fold cross-validation.
     The target variable is <code>log1p(price)</code> to handle the log-normal distribution.
     All metrics below are reported in original dollar space on out-of-fold predictions.</p>

  <div class="stats-grid">
    <div class="stat-box">
      <div class="label">R&sup2; Score</div>
      <div class="value">{model_results["overall"]["r2"]:.3f}</div>
    </div>
    <div class="stat-box">
      <div class="label">MAE</div>
      <div class="value">{fmt_price(model_results["overall"]["mae"])}</div>
    </div>
    <div class="stat-box">
      <div class="label">Median AE</div>
      <div class="value">{fmt_price(model_results["overall"]["median_ae"])}</div>
    </div>
    <div class="stat-box">
      <div class="label">RMSE</div>
      <div class="value">{fmt_price(model_results["overall"]["rmse"])}</div>
    </div>
    <div class="stat-box">
      <div class="label">MAPE</div>
      <div class="value">{model_results["overall"]["mape"]:.1f}%</div>
    </div>
    <div class="stat-box">
      <div class="label">Samples</div>
      <div class="value">{model_results["n_samples"]:,}</div>
    </div>
  </div>

  <h3>Cross-Validation Fold Results</h3>
  <table>
    <thead><tr><th>Fold</th><th>MAE</th><th>RMSE</th><th>R&sup2;</th><th>MAPE</th><th>Trees</th></tr></thead>
    <tbody>
    {"".join(f'<tr><td>{fm["fold"]}</td><td>{fmt_price(fm["mae"])}</td><td>{fmt_price(fm["rmse"])}</td><td>{fm["r2"]:.4f}</td><td>{fm["mape"]:.1f}%</td><td>{fm["num_trees"]}</td></tr>' for fm in model_results["fold_metrics"])}
    </tbody>
  </table>

  <h3>Error Percentiles</h3>
  <table>
    <thead><tr><th>Percentile</th><th>Absolute Error</th></tr></thead>
    <tbody>
    {"".join(f'<tr><td>{k.upper()}</td><td>{fmt_price(v)}</td></tr>' for k, v in model_results["error_percentiles"].items())}
    </tbody>
  </table>
  <p>50% of predictions are within <strong>{fmt_price(model_results["error_percentiles"]["p50"])}</strong> of the actual price,
     and 90% are within <strong>{fmt_price(model_results["error_percentiles"]["p90"])}</strong>.</p>
</div>

<div class="card">
  <h3>Actual vs Predicted</h3>
  <div class="chart"><img src="data:image/png;base64,{charts["actual_vs_pred"]}" alt="Actual vs Predicted"></div>
  <p>Points cluster tightly around the diagonal for properties under $3M. Higher-value properties show
     more prediction variance, which is expected given their scarcity in the training data.</p>
</div>

<div class="card">
  <h3>Residual Analysis</h3>
  <div class="chart"><img src="data:image/png;base64,{charts["residuals"]}" alt="Residuals"></div>
  <p>Residuals are approximately centered at zero with slight heteroscedasticity &mdash; prediction error
     increases with property value. The percentage error distribution is roughly symmetric, indicating
     no systematic over- or under-prediction bias.</p>
</div>

<div class="card">
  <h3>Feature Importance</h3>
  <div class="chart"><img src="data:image/png;base64,{charts["feat_importance"]}" alt="Feature importance"></div>
  <p><strong>Distance from CBD</strong> is the dominant predictor, followed by suburb longitude (east-west position),
     property size, suburb median income, and number of bathrooms. The macroeconomic features (cash rate,
     property inflation index) also contribute meaningfully, capturing temporal price trends.</p>
</div>
'''}

<!-- ────────────── Recommendations ────────────── -->
<h2>{"10" if model_results else "9"}. Further Recommendations</h2>
<div class="card">
  <ol style="padding-left:1.2rem;">
    <li><strong>Suburb-level encoding</strong> &mdash; target encoding or embedding suburb identity could capture local micro-market effects beyond what lat/lng and median income provide.</li>
    <li><strong>Temporal features</strong> &mdash; adding lagged price indices or rolling suburb medians may improve temporal generalization.</li>
    <li><strong>Segment-specific models</strong> &mdash; separate models for houses vs apartments, or inner-city vs outer suburbs, could reduce heteroscedasticity.</li>
    <li><strong>Hyperparameter tuning</strong> &mdash; Bayesian optimization over learning rate, tree depth, and regularization parameters.</li>
    <li><strong>Ensemble methods</strong> &mdash; blending with a linear model or CatBoost may improve robustness.</li>
  </ol>
</div>

<footer>
  Generated from <code>domain_properties_clean.csv</code> &middot; {len(df_clean):,} records &middot; {df_clean['date_sold'].min().strftime('%b %Y')} &ndash; {df_clean['date_sold'].max().strftime('%b %Y')}
</footer>

</div>
</body>
</html>"""
    return html


if __name__ == "__main__":
    df_raw = pd.read_csv("data/domain_properties.csv")
    df_clean = pd.read_csv("data/domain_properties_clean.csv")
    df_clean["date_sold"] = pd.to_datetime(df_clean["date_sold"], dayfirst=True)

    model_results = None
    model_path = Path("model_results.json")
    if model_path.exists():
        model_results = json.loads(model_path.read_text())
        print(f"Loaded model results from {model_path}")

    html = build_report(df_raw, df_clean, model_results)
    out_path = Path("report.html")
    out_path.write_text(html)
    print(f"Report written to {out_path.resolve()}")
