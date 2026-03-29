export const StatCard = ({
  label,
  value,
  subtitle,
}: {
  label: string;
  value: string;
  subtitle?: string;
}) => (
  <div className="bg-[#fff9e6] rounded-lg p-4 text-center">
    <div className="text-xs font-semibold uppercase tracking-wider text-[#6b6b6b]">
      {label}
    </div>
    <div className="text-2xl font-bold text-[#b5920a] mt-1">{value}</div>
    {subtitle && (
      <div className="text-xs text-[#6b6b6b] mt-0.5">{subtitle}</div>
    )}
  </div>
);
