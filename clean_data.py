"""Clean Melbourne housing dataset.

Addresses data quality issues found during audit:
- Inf values in BuildingArea
- Implausible bedroom/bathroom/car/landsize/building area values
- Zero-encoded nulls
- Suburb case inconsistencies
- YearBuilt outliers
- Near-duplicate rows
- Missing Price (target)
"""

import pandas as pd
import numpy as np


def clean(input_path: str, output_path: str) -> None:
    df = pd.read_csv(input_path, low_memory=False)
    n_original = len(df)
    changes: list[str] = []

    # --- Convert BuildingArea to numeric (has "inf" strings) ---
    df["BuildingArea"] = pd.to_numeric(df["BuildingArea"], errors="coerce")
    inf_mask = np.isinf(df["BuildingArea"])
    df.loc[inf_mask, "BuildingArea"] = np.nan
    changes.append(f"BuildingArea inf -> NaN: {inf_mask.sum()} rows")

    # --- Drop rows missing Price (target) ---
    no_price = df["Price"].isna()
    df = df[~no_price].copy()
    changes.append(f"Dropped missing Price: {no_price.sum()} rows")

    # --- Fix Suburb case inconsistencies ---
    df["Suburb"] = df["Suburb"].str.strip().str.title()

    # --- Zero-encoded nulls -> NaN ---
    zero_null_cols = ["Bedroom", "Bathroom", "Landsize", "BuildingArea"]
    for col in zero_null_cols:
        mask = df[col] == 0
        count = mask.sum()
        if count > 0:
            df.loc[mask, col] = np.nan
            changes.append(f"{col} zero -> NaN: {count} rows")

    # --- Implausible Bedroom counts (>= 2x Rooms and Bedroom > 10) ---
    bad_bed = (df["Bedroom"] > 10) & (df["Bedroom"] >= 2 * df["Rooms"])
    df.loc[bad_bed, "Bedroom"] = np.nan
    changes.append(f"Implausible Bedroom -> NaN: {bad_bed.sum()} rows")

    # --- Implausible Bathroom (> 2x Rooms) ---
    bad_bath = df["Bathroom"] > 2 * df["Rooms"]
    df.loc[bad_bath, "Bathroom"] = np.nan
    changes.append(f"Implausible Bathroom -> NaN: {bad_bath.sum()} rows")

    # --- Implausible Car (> 10) ---
    bad_car = df["Car"] > 10
    df.loc[bad_car, "Car"] = np.nan
    changes.append(f"Implausible Car -> NaN: {bad_car.sum()} rows")

    # --- Implausible Landsize ---
    bad_land_huge = df["Landsize"] > 100_000
    df.loc[bad_land_huge, "Landsize"] = np.nan
    changes.append(f"Landsize > 100K sqm -> NaN: {bad_land_huge.sum()} rows")
    bad_land_unit = (df["Type"] == "u") & (df["Landsize"] > 2000)
    df.loc[bad_land_unit, "Landsize"] = np.nan
    changes.append(f"Unit Landsize > 2000 -> NaN: {bad_land_unit.sum()} rows")

    # --- Implausible BuildingArea ---
    bad_building = df["BuildingArea"] > 5000
    df.loc[bad_building, "BuildingArea"] = np.nan
    changes.append(f"BuildingArea > 5000 -> NaN: {bad_building.sum()} rows")

    # --- YearBuilt outliers ---
    bad_year = (df["YearBuilt"] < 1800) | (df["YearBuilt"] > 2025)
    df.loc[bad_year, "YearBuilt"] = np.nan
    changes.append(f"YearBuilt out of range -> NaN: {bad_year.sum()} rows")

    # --- Remove extreme price outliers (> $10M) ---
    extreme_price = df["Price"] > 10_000_000
    df = df[~extreme_price].copy()
    changes.append(f"Dropped Price > $10M: {extreme_price.sum()} rows")

    # --- Near-duplicate rows (same Address + Date + Price, keep first) ---
    dup_mask = df.duplicated(subset=["Address", "Date", "Price"], keep="first")
    df = df[~dup_mask].copy()
    changes.append(f"Dropped near-duplicates: {dup_mask.sum()} rows")

    # --- Drop rows with extreme Rooms (> 10, unless confirmed by Bedroom) ---
    bad_rooms = (df["Rooms"] > 10) & (
        df["Bedroom"].isna() | (df["Bedroom"] != df["Rooms"])
    )
    df = df[~bad_rooms].copy()
    changes.append(f"Dropped implausible Rooms > 10: {bad_rooms.sum()} rows")

    # --- Summary ---
    print("=== CLEANING SUMMARY ===")
    for c in changes:
        print(f"  {c}")
    print(f"\nOriginal: {n_original} rows")
    print(f"Cleaned:  {len(df)} rows ({n_original - len(df)} removed)")

    df.to_csv(output_path, index=False)
    print(f"\nSaved to {output_path}")


if __name__ == "__main__":
    clean("data/Melbourne_housing.csv", "data/Melbourne_housing_clean.csv")
