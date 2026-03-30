import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Papa from "papaparse";
import type { PropertyRow, ModelResults } from "../types/data";

interface DataState {
  data: PropertyRow[];
  modelResults: ModelResults | null;
  loading: boolean;
  error: string | null;
}

const DataContext = createContext<DataState>({
  data: [],
  modelResults: null,
  loading: true,
  error: null,
});

const parseDate = (s: string): Date => {
  const [d, m, y] = s.split("/");
  return new Date(Number(y), Number(m) - 1, Number(d));
};

const toNullableNum = (s: string): number | null =>
  s === "" || s === "NaN" ? null : Number(s);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<DataState>({
    data: [],
    modelResults: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [csvRes, modelRes] = await Promise.all([
          fetch("/data/Melbourne_housing_clean.csv"),
          fetch("/model_results.json"),
        ]);

        const csvText = await csvRes.text();
        const parsed = Papa.parse<Record<string, string>>(csvText, {
          header: true,
          skipEmptyLines: true,
        });

        const data: PropertyRow[] = parsed.data.map((r) => ({
          Suburb: r.Suburb,
          Address: r.Address,
          Rooms: Number(r.Rooms),
          Type: r.Type,
          Method: r.Method,
          SellerG: r.SellerG,
          Date: parseDate(r.Date),
          Distance: toNullableNum(r.Distance),
          Postcode: toNullableNum(r.Postcode),
          Bedroom: toNullableNum(r.Bedroom),
          Bathroom: toNullableNum(r.Bathroom),
          Car: toNullableNum(r.Car),
          Landsize: toNullableNum(r.Landsize),
          BuildingArea: toNullableNum(r.BuildingArea),
          YearBuilt: toNullableNum(r.YearBuilt),
          CouncilArea: r.CouncilArea,
          Latitude: toNullableNum(r.Latitude),
          Longtitude: toNullableNum(r.Longtitude),
          Regionname: r.Regionname,
          Propertycount: toNullableNum(r.Propertycount),
          ParkingArea: r.ParkingArea,
          Price: Number(r.Price),
        }));

        const modelResults: ModelResults = await modelRes.json();

        setState({ data, modelResults, loading: false, error: null });
      } catch (e) {
        setState((s) => ({
          ...s,
          loading: false,
          error: e instanceof Error ? e.message : "Failed to load data",
        }));
      }
    };
    load();
  }, []);

  return <DataContext.Provider value={state}>{children}</DataContext.Provider>;
};

export const useData = () => useContext(DataContext);
