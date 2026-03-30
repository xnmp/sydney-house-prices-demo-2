const SECTIONS = [
  "Overview",
  "Cleaning",
  "Price Distribution",
  "Property Types",
  "Price Trends",
  "Geography",
  "Bedrooms",
  "Correlations",
  "Model Results",
];

export const Header = ({ activeSection }: { activeSection: string }) => (
  <header className="sticky top-0 z-50 bg-white border-b-4 border-[#FFCC00] shadow-sm">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-[#FFCC00] rounded" />
        <h1 className="text-xl font-bold text-[#1a1a1a]">
          Melbourne House Prices
        </h1>
      </div>
      <nav className="hidden lg:flex gap-1">
        {SECTIONS.map((s) => (
          <a
            key={s}
            href={`#${s.toLowerCase().replace(/\s+/g, "-")}`}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeSection === s
                ? "bg-[#FFCC00] text-[#1a1a1a]"
                : "text-[#6b6b6b] hover:bg-[#fff4cc] hover:text-[#1a1a1a]"
            }`}
          >
            {s}
          </a>
        ))}
      </nav>
    </div>
  </header>
);
