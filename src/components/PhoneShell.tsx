import type { ReactNode } from "react";

export function PhoneShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-[2.4rem] border border-slate-200 bg-slate-950 p-2 shadow-2xl">
      <div className="relative min-h-[820px] overflow-hidden rounded-[2rem] bg-slate-50">
        <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-slate-950" />
        {children}
      </div>
    </div>
  );
}
