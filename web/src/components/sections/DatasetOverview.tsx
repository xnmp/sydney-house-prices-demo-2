import { useMemo } from "react";
import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { StatCard } from "../layout/StatCard";
import { Section } from "../layout/Section";
import { formatPriceFull, formatNumber } from "../../utils/formatters";

export const DatasetOverview = () => {
  const { data } = useData();

  const stats = useMemo(() => {
    const uniqueSuburbs = new Set(data.map((r) => r.Suburb)).size;
    const uniqueRegions = new Set(data.map((r) => r.Regionname)).size;
    const dates = data.map((r) => r.Date.getTime());
    const minDate = new Date(Math.min(...dates));
    const maxDate = new Date(Math.max(...dates));

    const prices = data.map((r) => r.Price);
    const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
    const sorted = [...prices].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];

    return { uniqueSuburbs, uniqueRegions, minDate, maxDate, mean, median };
  }, [data]);

  const fmt = (d: Date) =>
    d.toLocaleDateString("en-AU", { month: "short", year: "numeric" });

  return (
    <Section id="overview" title="Dataset Overview" number={1}>
      <Card>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
          <StatCard label="Total Sales" value={formatNumber(data.length)} />
          <StatCard label="Features" value="22" />
          <StatCard label="Suburbs" value={formatNumber(stats.uniqueSuburbs)} />
          <StatCard
            label="Date Range"
            value={`${fmt(stats.minDate)} – ${fmt(stats.maxDate)}`}
          />
          <StatCard label="Regions" value={String(stats.uniqueRegions)} />
          <StatCard label="Median Price" value={formatPriceFull(stats.median)} />
        </div>
        <p className="text-sm text-[#6b6b6b] leading-relaxed">
          Residential property sales across greater Melbourne (2016–2018).
          Each record includes sale price, property attributes (rooms, bedrooms,
          bathrooms, car spaces, land/building area, year built), location
          (suburb, council area, region, lat/lng), and sale method. Properties
          are classified as house (h), townhouse (t), or unit (u). Mean price is{" "}
          <strong>{formatPriceFull(stats.mean)}</strong>.
        </p>
      </Card>
    </Section>
  );
};
