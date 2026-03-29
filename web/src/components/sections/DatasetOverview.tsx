import { useData } from "../../context/DataContext";
import { Card } from "../layout/Card";
import { StatCard } from "../layout/StatCard";
import { Section } from "../layout/Section";
import { formatPriceFull, formatNumber } from "../../utils/formatters";

export const DatasetOverview = () => {
  const { data } = useData();

  const uniqueSuburbs = new Set(data.map((r) => r.suburb)).size;
  const uniqueTypes = new Set(data.map((r) => r.type)).size;
  const dates = data.map((r) => r.date_sold.getTime());
  const minDate = new Date(Math.min(...dates));
  const maxDate = new Date(Math.max(...dates));
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-AU", { month: "short", year: "numeric" });

  const prices = data.map((r) => r.price);
  const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
  const median = [...prices].sort((a, b) => a - b)[Math.floor(prices.length / 2)];

  return (
    <Section id="overview" title="Dataset Overview" number={1}>
      <Card>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
          <StatCard label="Total Sales" value={formatNumber(data.length)} />
          <StatCard label="Features" value="17" />
          <StatCard label="Suburbs" value={formatNumber(uniqueSuburbs)} />
          <StatCard
            label="Date Range"
            value={`${fmt(minDate)} – ${fmt(maxDate)}`}
          />
          <StatCard label="Property Types" value={String(uniqueTypes)} />
          <StatCard label="Median Price" value={formatPriceFull(median)} />
        </div>
        <p className="text-sm text-[#6b6b6b] leading-relaxed">
          Residential property sales across greater Sydney, sourced from Domain.
          Each record includes sale price, property attributes (bedrooms,
          bathrooms, parking, lot size), suburb demographics (population, median
          income, area), geographic coordinates, and macroeconomic indicators
          (cash rate, property inflation index). Mean price is{" "}
          <strong>{formatPriceFull(mean)}</strong>.
        </p>
      </Card>
    </Section>
  );
};
