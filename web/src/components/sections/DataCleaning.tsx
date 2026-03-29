import { Card } from "../layout/Card";
import { Section } from "../layout/Section";

const CLEANING_STEPS = [
  { issue: "Property size < 20 sqm", action: "Removed", affected: 2 },
  { issue: "Multi-dwelling entries (bed>10, bath>10, parking>15)", action: "Removed", affected: 52 },
  { issue: "Duplicate sales (same price/date/suburb/bed/bath/size/type)", action: "Removed (kept first)", affected: 30 },
  { issue: "Residential properties with 0 bedrooms", action: "Recoded to NaN", affected: 21 },
  { issue: "Residential properties with 0 bathrooms", action: "Recoded to NaN", affected: 44 },
  { issue: "Oversized apartment/townhouse lots (>5000 sqm)", action: "Size set to NaN", affected: 3 },
];

const REMAINING_NANS = [
  { column: "num_bath", count: 44, pct: "0.4%" },
  { column: "num_bed", count: 21, pct: "0.2%" },
  { column: "property_size", count: 3, pct: "0.0%" },
];

export const DataCleaning = () => (
  <Section id="cleaning" title="Data Cleaning" number={2}>
    <Card>
      <p className="text-sm text-[#6b6b6b] mb-4">
        The raw dataset contained <strong>11,160</strong> rows. After cleaning,{" "}
        <strong>11,076</strong> rows remain (<strong>84</strong> removed, 0.8%).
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
                    s.action === "Removed" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"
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
