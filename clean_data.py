import pandas as pd
import numpy as np

df = pd.read_csv("data/domain_properties.csv")
print(f"Starting rows: {len(df)}")

# ── 1. Drop rows with implausible property size ──
small = df["property_size"] < 20
print(f"Dropping {small.sum()} rows with property_size < 20 sqm")
df = df[~small]

# ── 2. Drop rows where bedroom/bathroom/parking counts are clearly multi-dwelling ──
# These are blocks of units or boarding houses with inflated counts on small lots
multi_dwelling = (
    (df["num_bed"] > 10) | (df["num_bath"] > 10) | (df["num_parking"] > 15)
)
print(f"Dropping {multi_dwelling.sum()} rows with num_bed>10 or num_bath>10 or num_parking>15")
df = df[~multi_dwelling]

# ── 3. Replace 0 bed/bath with NaN for non-vacant-land types ──
residential = df["type"] != "Vacant land"
bed_zero = residential & (df["num_bed"] == 0)
bath_zero = residential & (df["num_bath"] == 0)
print(f"Setting {bed_zero.sum()} residential 0-bed values to NaN")
print(f"Setting {bath_zero.sum()} residential 0-bath values to NaN")
df.loc[bed_zero, "num_bed"] = np.nan
df.loc[bath_zero, "num_bath"] = np.nan

# ── 4. Fix misclassified property types ──
# Large property_size listed as Apartment/Townhouse — cap at reasonable thresholds
apt_types = ["Apartment / Unit / Flat", "Townhouse", "Studio"]
misclassified_size = df["type"].isin(apt_types) & (df["property_size"] > 5000)
print(f"Setting {misclassified_size.sum()} oversized apartment/townhouse property_size to NaN")
df.loc[misclassified_size, "property_size"] = np.nan

# ── 5. Drop exact duplicate rows (price + date + suburb + beds + baths + size + type) ──
dup_cols = ["price", "date_sold", "suburb", "num_bed", "num_bath", "property_size", "type"]
dupes = df.duplicated(subset=dup_cols, keep="first")
print(f"Dropping {dupes.sum()} duplicate rows (same price/date/suburb/bed/bath/size/type)")
df = df[~dupes]

# ── 6. Drop the $60M outlier ──
extreme_price = df["price"] >= 60_000_000
print(f"Dropping {extreme_price.sum()} rows with price >= $60M")
df = df[~extreme_price]

# ── Save ──
df.to_csv("data/domain_properties_clean.csv", index=False)
print(f"\nFinal rows: {len(df)}")
print(f"Saved to data/domain_properties_clean.csv")

# Summary of remaining NaNs
print(f"\nRemaining NaN counts:")
nans = df.isnull().sum()
nans = nans[nans > 0]
if nans.empty:
    print("  None")
else:
    for col, cnt in nans.items():
        print(f"  {col}: {cnt} ({cnt / len(df) * 100:.1f}%)")
