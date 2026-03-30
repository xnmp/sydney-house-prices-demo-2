import { Card } from "../layout/Card";
import { Section } from "../layout/Section";

const CLEANING_STEPS = [
  { issue: "Missing Price (target)", action: "Removed", affected: "7,610" },
  { issue: "BuildingArea 'inf' strings", action: "Set to NaN", affected: "7" },
  { issue: "Zero-encoded Landsize", action: "Set to NaN", affected: "1,942" },
  { issue: "Zero-encoded Bedroom/Bathroom/BuildingArea", action: "Set to NaN", affected: "111" },
  { issue: "Implausible Bedroom (>10, 2x Rooms)", action: "Set to NaN", affected: "1" },
  { issue: "Implausible Car (>10)", action: "Set to NaN", affected: "2" },
  { issue: "Landsize > 100K sqm", action: "Set to NaN", affected: "2" },
  { issue: "Unit Landsize > 2000 sqm", action: "Set to NaN", affected: "177" },
  { issue: "BuildingArea > 5000 sqm", action: "Set to NaN", affected: "3" },
  { issue: "YearBuilt out of range (<1800 or >2025)", action: "Set to NaN", affected: "1" },
  { issue: "Price > $10M outliers", action: "Removed", affected: "1" },
  { issue: "Near-duplicate rows", action: "Removed (kept first)", affected: "6" },
  { issue: "Implausible Rooms > 10", action: "Removed", affected: "1" },
];

const REMAINING_NANS = [
  { column: "BuildingArea", count: "14,834", pct: "54.5%" },
  { column: "YearBuilt", count: "15,110", pct: "55.5%" },
  { column: "Landsize", count: "9,247", pct: "33.9%" },
  { column: "Car", count: "6,829", pct: "25.1%" },
  { column: "Bathroom", count: "6,438", pct: "23.6%" },
  { column: "Bedroom", count: "6,423", pct: "23.6%" },
  { column: "Latitude", count: "6,301", pct: "23.1%" },
  { column: "Longtitude", count: "6,301", pct: "23.1%" },
];

export const DataCleaning = () => (
  <Section id="cleaning" title="Data Cleaning" number={2}>
    <Card>
      <p className="text-sm text-[#6b6b6b] mb-4">
        The raw dataset contained <strong>34,857</strong> rows. After cleaning,{" "}
        <strong>27,239</strong> rows remain (<strong>7,618</strong> removed, 21.9%
        — primarily due to missing price values).
      </p>

      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-2">
        Issues Addressed
      </h3>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#fff9e6]">
              <th className="text-left px-3 py-2 font-semibold text-xs uppercase tracking-wider text-[#6b6b6b]">Issue</th>
              <th className="text-left px-3 py-2 font-semibold text-xs uppercase tracking-wider text-[#6b6b6b]">Action</th>
              <th className="text-right px-3 py-2 font-semibold text-xs uppercase tracking-wider text-[#6b6b6b]">Rows</th>
            </tr>
          </thead>
          <tbody>
            {CLEANING_STEPS.map((s) => (
              <tr key={s.issue} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
                <td className="px-3 py-2">{s.issue}</td>
                <td className="px-3 py-2">
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                    s.action === "Removed" || s.action === "Removed (kept first)"
                      ? "bg-red-50 text-red-700"
                      : "bg-amber-50 text-amber-700"
                  }`}>
                    {s.action}
                  </span>
                </td>
                <td className="px-3 py-2 text-right font-mono">{s.affected}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6b6b6b] mb-2">
        Remaining Missing Values
      </h3>
      <p className="text-xs text-[#6b6b6b] mb-2">
        High missingness in BuildingArea/YearBuilt is inherent to the dataset.
        The model uses only complete rows for these features.
      </p>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#fff9e6]">
            <th className="text-left px-3 py-2 font-semibold text-xs uppercase tracking-wider text-[#6b6b6b]">Column</th>
            <th className="text-right px-3 py-2 font-semibold text-xs uppercase tracking-wider text-[#6b6b6b]">Count</th>
            <th className="text-right px-3 py-2 font-semibold text-xs uppercase tracking-wider text-[#6b6b6b]">%</th>
          </tr>
        </thead>
        <tbody>
          {REMAINING_NANS.map((n) => (
            <tr key={n.column} className="border-b border-[#e6d9a8] hover:bg-[#fff4cc] transition-colors">
              <td className="px-3 py-2 font-mono text-sm">{n.column}</td>
              <td className="px-3 py-2 text-right font-mono">{n.count}</td>
              <td className="px-3 py-2 text-right font-mono">{n.pct}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </Section>
);
