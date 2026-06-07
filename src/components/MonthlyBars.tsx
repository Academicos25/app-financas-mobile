import type { ReportCategoryTotal } from "../types/finance";
import { moeda } from "../utils/currency";

type MonthlyBarsProps = {
  title: string;
  items: ReportCategoryTotal[];
  emptyMessage: string;
};

export function MonthlyBars({ title, items, emptyMessage }: MonthlyBarsProps) {
  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <h3 className="text-base font-bold text-slate-950">{title}</h3>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">{emptyMessage}</p>
      ) : (
        <div className="mt-5 space-y-4">
          {items.map((item) => (
            <div key={item.categoria}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-700">
                  {item.categoria}
                </span>

                <span className="text-sm font-bold text-slate-950">
                  {moeda(item.total)}
                </span>
              </div>

              <div className="h-3 rounded-full bg-slate-100">
                <div
                  className="h-3 rounded-full bg-blue-950"
                  style={{ width: `${Math.max(item.percent, 8)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}