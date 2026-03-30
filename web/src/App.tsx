import { useState, useEffect } from "react";
import { DataProvider, useData } from "./context/DataContext";
import { Header } from "./components/layout/Header";
import { DatasetOverview } from "./components/sections/DatasetOverview";
import { DataCleaning } from "./components/sections/DataCleaning";
import { PriceDistribution } from "./components/sections/PriceDistribution";
import { PropertyTypes } from "./components/sections/PropertyTypes";
import { PriceTrends } from "./components/sections/PriceTrends";
import { GeographicPatterns } from "./components/sections/GeographicPatterns";
import { PriceByBedrooms } from "./components/sections/PriceByBedrooms";
import { Correlations } from "./components/sections/Correlations";
import { ModelResults } from "./components/sections/ModelResults";

const SECTION_IDS = [
  { id: "overview", label: "Overview" },
  { id: "cleaning", label: "Cleaning" },
  { id: "price-distribution", label: "Price Distribution" },
  { id: "property-types", label: "Property Types" },
  { id: "price-trends", label: "Price Trends" },
  { id: "geography", label: "Geography" },
  { id: "bedrooms", label: "Bedrooms" },
  { id: "correlations", label: "Correlations" },
  { id: "model-results", label: "Model Results" },
];

const AppContent = () => {
  const { loading, error } = useData();
  const [activeSection, setActiveSection] = useState("Overview");

  // IntersectionObserver is a genuine DOM side effect — useEffect is appropriate here
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = SECTION_IDS.find((s) => s.id === entry.target.id);
            if (match) setActiveSection(match.label);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    for (const s of SECTION_IDS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff9e6] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#FFCC00] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#6b6b6b] font-medium">Loading dataset...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#fff9e6] flex items-center justify-center">
        <div className="bg-white border border-red-200 rounded-xl p-8 max-w-md">
          <h2 className="text-lg font-bold text-red-700 mb-2">
            Error Loading Data
          </h2>
          <p className="text-sm text-[#6b6b6b]">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff9e6]">
      <Header activeSection={activeSection} />
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-12">
        <DatasetOverview />
        <DataCleaning />
        <PriceDistribution />
        <PropertyTypes />
        <PriceTrends />
        <GeographicPatterns />
        <PriceByBedrooms />
        <Correlations />
        <ModelResults />
        <footer className="text-center text-xs text-[#6b6b6b] py-8 border-t border-[#e6d9a8]">
          Melbourne House Prices EDA · Melbourne Housing Dataset · Built with React
          + Plotly.js
        </footer>
      </main>
    </div>
  );
};

const App = () => (
  <DataProvider>
    <AppContent />
  </DataProvider>
);

export default App;
