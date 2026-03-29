import type { ReactNode } from "react";

export const Section = ({
  id,
  title,
  number,
  children,
}: {
  id: string;
  title: string;
  number: number;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-20">
    <h2 className="text-xl font-bold text-[#1a1a1a] mb-4 pb-2 border-b-2 border-[#FFCC00]">
      {number}. {title}
    </h2>
    <div className="space-y-4">{children}</div>
  </section>
);
