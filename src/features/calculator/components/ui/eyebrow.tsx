import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.24em] text-black">
      {children}
    </p>
  );
}
