import type { ReactNode } from "react";

export const Card = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={`bg-white border border-[#e6d9a8] rounded-xl p-6 shadow-sm ${className}`}
  >
    {children}
  </div>
);
