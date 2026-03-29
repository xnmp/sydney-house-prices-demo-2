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
          fetch("/data/domain_properties_clean.csv"),
          fetch("/model_results.json"),
        ]);

        const csvText = await csvRes.text();
        const parsed = Papa.parse<Record<string, string>>(csvText, {
          header: true,
          skipEmptyLines: true,
        });

        const data: PropertyRow[] = parsed.data.map((r) => ({
          price: Number(r.price),
          date_sold: parseDate(r.date_sold),
          suburb: r.suburb,
          num_bath: r.num_bath === "" ? null : Number(r.num_bath),
          num_bed: r.num_bed === "" ? null : Number(r.num_bed),
          num_parking: Number(r.num_parking),
          property_size: r.property_size === "" ? null : Number(r.property_size),
          type: r.type,
          suburb_population: Number(r.suburb_population),
          suburb_median_income: Number(r.suburb_median_income),
          suburb_sqkm: Number(r.suburb_sqkm),
          suburb_lat: Number(r.suburb_lat),
          suburb_lng: Number(r.suburb_lng),
          suburb_elevation: Number(r.suburb_elevation),
          cash_rate: Number(r.cash_rate),
          property_inflation_index: Number(r.property_inflation_index),
          km_from_cbd: Number(r.km_from_cbd),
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
