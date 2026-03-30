"""Exploratory Data Analysis for Melbourne housing dataset.

Generates static charts saved to plots/ directory.
"""

import matplotlib
matplotlib.use("Agg")

import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd
import numpy as np
from pathlib import Path

PLOTS_DIR = Path("plots")
PLOTS_DIR.mkdir(exist_ok=True)

df = pd.read_csv("data/Melbourne_housing_clean.csv")
df["Date"] = pd.to_datetime(df["Date"], format="%d/%m/%Y")

sns.set_theme(style="whitegrid")

# ── 1. Target distribution (raw + log) ──
fig, axes = plt.subplots(1, 2, figsize=(14, 5))
axes[0].hist(df["Price"], bins=80, color="#b5920a", edgecolor="white", alpha=0.85)
axes[0].set_title("Price Distribution")
axes[0].set_xlabel("Price ($)")
axes[0].set_ylabel("Count")
axes[0].axvline(df["Price"].median(), color="red", linestyle="--", label=f'Median: ${df["Price"].median():,.0f}')
axes[0].legend()

axes[1].hist(np.log1p(df["Price"]), bins=80, color="#b5920a", edgecolor="white", alpha=0.85)
axes[1].set_title("Log(Price) Distribution")
axes[1].set_xlabel("Log(Price)")
axes[1].set_ylabel("Count")
plt.tight_layout()
plt.savefig(PLOTS_DIR / "01_price_distribution.png", dpi=150)
plt.close()

# ── 2. Categorical breakdowns ──
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

type_stats = df.groupby("Type")["Price"].agg(["count", "median"]).sort_values("median", ascending=True)
type_labels = {"h": "House", "t": "Townhouse", "u": "Unit"}
type_stats.index = [type_labels.get(t, t) for t in type_stats.index]
axes[0].barh(type_stats.index, type_stats["count"], color="#b5920a")
axes[0].set_title("Count by Property Type")
axes[0].set_xlabel("Count")

axes[1].barh(type_stats.index, type_stats["median"], color="#FFCC00")
axes[1].set_title("Median Price by Property Type")
axes[1].set_xlabel("Median Price ($)")
for i, v in enumerate(type_stats["median"]):
    axes[1].text(v + 10000, i, f"${v:,.0f}", va="center", fontsize=10)
plt.tight_layout()
plt.savefig(PLOTS_DIR / "02_type_breakdown.png", dpi=150)
plt.close()

# Region breakdown
fig, axes = plt.subplots(1, 2, figsize=(14, 6))
region_stats = df.groupby("Regionname")["Price"].agg(["count", "median"]).sort_values("median", ascending=True)
axes[0].barh(region_stats.index, region_stats["count"], color="#b5920a")
axes[0].set_title("Count by Region")
axes[0].set_xlabel("Count")

axes[1].barh(region_stats.index, region_stats["median"], color="#FFCC00")
axes[1].set_title("Median Price by Region")
axes[1].set_xlabel("Median Price ($)")
plt.tight_layout()
plt.savefig(PLOTS_DIR / "03_region_breakdown.png", dpi=150)
plt.close()

# ── 3. Top/bottom suburbs by median price ──
suburb_stats = df.groupby("Suburb")["Price"].agg(["count", "median"])
suburb_stats = suburb_stats[suburb_stats["count"] >= 20].sort_values("median")

fig, axes = plt.subplots(1, 2, figsize=(14, 8))
bottom = suburb_stats.head(15)
top = suburb_stats.tail(15)

axes[0].barh(bottom.index, bottom["median"], color="#b5920a")
axes[0].set_title("Bottom 15 Suburbs (Median Price)")
axes[0].set_xlabel("Median Price ($)")

axes[1].barh(top.index, top["median"], color="#FFCC00")
axes[1].set_title("Top 15 Suburbs (Median Price)")
axes[1].set_xlabel("Median Price ($)")
plt.tight_layout()
plt.savefig(PLOTS_DIR / "04_suburb_top_bottom.png", dpi=150)
plt.close()

# ── 4. Correlation matrix ──
numeric_cols = ["Price", "Rooms", "Bedroom", "Bathroom", "Car", "Landsize",
                "BuildingArea", "Distance", "Propertycount", "YearBuilt"]
corr = df[numeric_cols].corr()

fig, ax = plt.subplots(figsize=(10, 8))
mask = np.triu(np.ones_like(corr, dtype=bool))
sns.heatmap(corr, mask=mask, annot=True, fmt=".2f", cmap="YlOrBr",
            center=0, ax=ax, square=True)
ax.set_title("Correlation Matrix")
plt.tight_layout()
plt.savefig(PLOTS_DIR / "05_correlation_matrix.png", dpi=150)
plt.close()

# ── 5. Time series trends ──
monthly = df.set_index("Date").resample("ME")["Price"].agg(["median", "mean", "count"])

fig, ax1 = plt.subplots(figsize=(14, 5))
ax1.plot(monthly.index, monthly["median"], color="#b5920a", marker="o", label="Median Price")
ax1.plot(monthly.index, monthly["mean"], color="#FFCC00", marker="s", label="Mean Price", alpha=0.7)
ax1.set_xlabel("Date")
ax1.set_ylabel("Price ($)")
ax1.set_title("Melbourne Housing Price Trends (Monthly)")
ax1.legend(loc="upper left")

ax2 = ax1.twinx()
ax2.bar(monthly.index, monthly["count"], alpha=0.2, color="gray", width=20, label="Sales Volume")
ax2.set_ylabel("Sales Count")
ax2.legend(loc="upper right")
plt.tight_layout()
plt.savefig(PLOTS_DIR / "06_time_trends.png", dpi=150)
plt.close()

# ── 6. Key scatter plots ──
fig, axes = plt.subplots(1, 3, figsize=(18, 5))
scatter_cols = ["Rooms", "BuildingArea", "Distance"]
for ax, col in zip(axes, scatter_cols):
    subset = df[[col, "Price"]].dropna()
    ax.scatter(subset[col], subset["Price"], alpha=0.1, s=5, color="#b5920a")
    ax.set_xlabel(col)
    ax.set_ylabel("Price ($)")
    ax.set_title(f"Price vs {col}")
plt.tight_layout()
plt.savefig(PLOTS_DIR / "07_scatter_plots.png", dpi=150)
plt.close()

# ── 7. Geographic plot ──
geo = df.dropna(subset=["Latitude", "Longtitude", "Price"])
fig, ax = plt.subplots(figsize=(10, 10))
scatter = ax.scatter(
    geo["Longtitude"], geo["Latitude"],
    c=np.log1p(geo["Price"]), cmap="YlOrRd",
    s=2, alpha=0.4
)
plt.colorbar(scatter, label="Log(Price)")
ax.set_title("Melbourne Property Prices (Geographic)")
ax.set_xlabel("Longitude")
ax.set_ylabel("Latitude")
plt.tight_layout()
plt.savefig(PLOTS_DIR / "08_geographic.png", dpi=150)
plt.close()

print(f"Generated {len(list(PLOTS_DIR.glob('*.png')))} plots in {PLOTS_DIR}/")
