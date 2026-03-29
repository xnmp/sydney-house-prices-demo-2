import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
from pathlib import Path

OUT = Path("eda_output")
OUT.mkdir(exist_ok=True)

df = pd.read_csv("data/domain_properties.csv")
df["date_sold"] = pd.to_datetime(df["date_sold"], dayfirst=True)

# ── 1. Basic shape & types ──
print("=" * 60)
print("DATASET OVERVIEW")
print("=" * 60)
print(f"Shape: {df.shape[0]} rows × {df.shape[1]} columns\n")
print("Dtypes:")
print(df.dtypes.to_string())
print()

# ── 2. Missing values ──
print("=" * 60)
print("MISSING VALUES")
print("=" * 60)
missing = df.isnull().sum()
missing = missing[missing > 0]
if missing.empty:
    print("No missing values.")
else:
    for col, cnt in missing.items():
        print(f"  {col}: {cnt} ({cnt / len(df) * 100:.1f}%)")
print()

# ── 3. Descriptive statistics ──
print("=" * 60)
print("NUMERIC SUMMARY")
print("=" * 60)
print(df.describe().T.to_string())
print()

# ── 4. Target variable: price ──
print("=" * 60)
print("PRICE DISTRIBUTION")
print("=" * 60)
print(f"  Mean:   ${df['price'].mean():,.0f}")
print(f"  Median: ${df['price'].median():,.0f}")
print(f"  Std:    ${df['price'].std():,.0f}")
print(f"  Min:    ${df['price'].min():,.0f}")
print(f"  Max:    ${df['price'].max():,.0f}")
print(f"  Skew:   {df['price'].skew():.2f}")
print(f"  Kurt:   {df['price'].kurtosis():.2f}")
print()

# ── 5. Categorical breakdowns ──
print("=" * 60)
print("PROPERTY TYPE COUNTS")
print("=" * 60)
print(df["type"].value_counts().to_string())
print()

print("=" * 60)
print("MEDIAN PRICE BY TYPE")
print("=" * 60)
print(df.groupby("type")["price"].median().sort_values(ascending=False).to_string())
print()

print("=" * 60)
print("TOP 10 SUBURBS BY MEDIAN PRICE")
print("=" * 60)
suburb_med = df.groupby("suburb")["price"].agg(["median", "count"])
suburb_med = suburb_med[suburb_med["count"] >= 10].sort_values("median", ascending=False)
print(suburb_med.head(10).to_string())
print()

print("=" * 60)
print("BOTTOM 10 SUBURBS BY MEDIAN PRICE (min 10 sales)")
print("=" * 60)
print(suburb_med.tail(10).to_string())
print()

# ── 6. Correlations ──
print("=" * 60)
print("CORRELATIONS WITH PRICE")
print("=" * 60)
numeric_cols = df.select_dtypes(include="number").columns
corr_with_price = df[numeric_cols].corr()["price"].drop("price").sort_values(ascending=False)
print(corr_with_price.to_string())
print()

# ── 7. Date range ──
print("=" * 60)
print("DATE RANGE")
print("=" * 60)
print(f"  Earliest: {df['date_sold'].min().date()}")
print(f"  Latest:   {df['date_sold'].max().date()}")
print(f"  Span:     {(df['date_sold'].max() - df['date_sold'].min()).days} days")
print()

# ── PLOTS ──
sns.set_theme(style="whitegrid")

# Price distribution
fig, axes = plt.subplots(1, 2, figsize=(14, 5))
axes[0].hist(df["price"], bins=80, edgecolor="white", color="steelblue")
axes[0].set_title("Price Distribution")
axes[0].set_xlabel("Price ($)")
axes[1].hist(np.log10(df["price"]), bins=80, edgecolor="white", color="steelblue")
axes[1].set_title("Price Distribution (log10)")
axes[1].set_xlabel("log10(Price)")
fig.tight_layout()
fig.savefig(OUT / "01_price_distribution.png", dpi=150)
plt.close()

# Price by type
fig, ax = plt.subplots(figsize=(10, 5))
df.boxplot(column="price", by="type", ax=ax, showfliers=False)
ax.set_title("Price by Property Type (outliers hidden)")
ax.set_ylabel("Price ($)")
fig.suptitle("")
fig.tight_layout()
fig.savefig(OUT / "02_price_by_type.png", dpi=150)
plt.close()

# Price over time
monthly = df.set_index("date_sold").resample("ME")["price"].median()
fig, ax = plt.subplots(figsize=(12, 5))
monthly.plot(ax=ax, marker="o", markersize=3, color="steelblue")
ax.set_title("Median Sale Price Over Time (Monthly)")
ax.set_ylabel("Median Price ($)")
fig.tight_layout()
fig.savefig(OUT / "03_price_over_time.png", dpi=150)
plt.close()

# Correlation heatmap
fig, ax = plt.subplots(figsize=(12, 10))
sns.heatmap(df[numeric_cols].corr(), annot=True, fmt=".2f", cmap="RdBu_r", center=0, ax=ax)
ax.set_title("Correlation Heatmap")
fig.tight_layout()
fig.savefig(OUT / "04_correlation_heatmap.png", dpi=150)
plt.close()

# Price vs distance from CBD
fig, ax = plt.subplots(figsize=(10, 6))
ax.scatter(df["km_from_cbd"], df["price"], alpha=0.15, s=8, color="steelblue")
ax.set_xlabel("Distance from CBD (km)")
ax.set_ylabel("Price ($)")
ax.set_title("Price vs Distance from CBD")
fig.tight_layout()
fig.savefig(OUT / "05_price_vs_distance.png", dpi=150)
plt.close()

# Price vs bedrooms
fig, ax = plt.subplots(figsize=(10, 5))
bed_counts = df[df["num_bed"] <= 6]
bed_counts.boxplot(column="price", by="num_bed", ax=ax, showfliers=False)
ax.set_title("Price by Number of Bedrooms (outliers hidden)")
ax.set_ylabel("Price ($)")
ax.set_xlabel("Bedrooms")
fig.suptitle("")
fig.tight_layout()
fig.savefig(OUT / "06_price_by_bedrooms.png", dpi=150)
plt.close()

# Sales volume over time
monthly_vol = df.set_index("date_sold").resample("ME")["price"].count()
fig, ax = plt.subplots(figsize=(12, 5))
monthly_vol.plot(kind="bar", ax=ax, color="steelblue", width=0.9)
ax.set_title("Monthly Sales Volume")
ax.set_ylabel("Number of Sales")
ax.xaxis.set_major_locator(plt.MaxNLocator(20))
ax.tick_params(axis="x", rotation=45)
fig.tight_layout()
fig.savefig(OUT / "07_sales_volume.png", dpi=150)
plt.close()

# Geographic scatter
fig, ax = plt.subplots(figsize=(10, 10))
sc = ax.scatter(df["suburb_lng"], df["suburb_lat"], c=df["price"], cmap="RdYlGn_r",
                alpha=0.3, s=8, norm=matplotlib.colors.LogNorm())
fig.colorbar(sc, label="Price ($)")
ax.set_xlabel("Longitude")
ax.set_ylabel("Latitude")
ax.set_title("Geographic Price Distribution")
fig.tight_layout()
fig.savefig(OUT / "08_geographic_prices.png", dpi=150)
plt.close()

print(f"Charts saved to {OUT.resolve()}/")
