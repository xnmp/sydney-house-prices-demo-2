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
    axes[0].hist(df["price"], bins=80, edgecolor="white", color="#4a90d9")
    axes[0].set_title("Price Distribution")
    axes[0].set_xlabel("Price ($)")
    axes[0].set_ylabel("Count")
    axes[1].hist(np.log10(df["price"]), bins=80, edgecolor="white", color="#4a90d9")
    axes[1].set_title("Price Distribution (log₁₀)")
    axes[1].set_xlabel("log₁₀(Price)")
    axes[1].set_ylabel("Count")
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_price_by_type(df: pd.DataFrame) -> str:
    type_med = df.groupby("type")["price"].median().sort_values(ascending=True)
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.barh(type_med.index, type_med.values, color="#4a90d9")
    ax.set_xlabel("Median Price ($)")
    ax.set_title("Median Price by Property Type")
    ax.xaxis.set_major_formatter(plt.FuncFormatter(lambda x, _: f"${x:,.0f}"))
    fig.tight_layout()
    return fig_to_base64(fig)


def make_chart_price_over_time(df: pd.DataFrame) -> str:
    monthly = df.set_index("date_sold").resample("ME")["price"].median()
    fig, ax = plt.subplots(figsize=(12, 5))
    monthly.plot(ax=ax, marker="o", markersize=3, color="#4a90d9")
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
    ax.scatter(df["km_from_cbd"], df["price"], alpha=0.15, s=8, color="#4a90d9")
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
    ax.bar(monthly_vol.index, monthly_vol.values, width=25, color="#4a90d9")
    ax.set_title("Monthly Sales Volume")
    ax.set_ylabel("Number of Sales")
    ax.set_xlabel("")
    fig.autofmt_xdate()
    fig.tight_layout()
    return fig_to_base64(fig)


def build_report(df_raw: pd.DataFrame, df_clean: pd.DataFrame) -> str:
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
    --bg: #f8f9fa;
    --card: #ffffff;
    --accent: #4a90d9;
    --text: #2c3e50;
    --muted: #6c757d;
    --border: #dee2e6;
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
  tr:hover {{ background: #f1f5f9; }}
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

<!-- ────────────── Modelling ────────────── -->
<h2>9. Modelling Recommendations</h2>
<div class="card">
  <ol style="padding-left:1.2rem;">
    <li><strong>Log-transform the target</strong> &mdash; price is log-normal; predicting log(price) will improve model fit and reduce outlier influence.</li>
    <li><strong>Address multicollinearity</strong> &mdash; drop or combine correlated features. Consider keeping <code>km_from_cbd</code> over lat/lng, and one of cash_rate/inflation_index.</li>
    <li><strong>Encode property type</strong> &mdash; significant price variation across types makes this an important categorical feature.</li>
    <li><strong>Handle remaining NaNs</strong> &mdash; median imputation for the small number of missing bed/bath/size values, or drop if using tree-based models.</li>
    <li><strong>Consider feature engineering</strong> &mdash; price per sqm, bed-to-bath ratio, or suburb-level aggregates may add predictive power.</li>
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

    html = build_report(df_raw, df_clean)
    out_path = Path("report.html")
    out_path.write_text(html)
    print(f"Report written to {out_path.resolve()}")
