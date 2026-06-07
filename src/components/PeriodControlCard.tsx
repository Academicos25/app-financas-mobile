import { CalendarDays } from "lucide-react";
import type { ControlPeriod } from "../types/finance";

type PeriodControlCardProps = {
  value: ControlPeriod;
  onChange: (value: ControlPeriod) => void;
};

const options: { value: ControlPeriod; label: string }[] = [
  { value: "mensal", label: "Mensal" },
  { value: "trimestral", label: "Trimestral" },
  { value: "anual", label: "Anual" },
];

export function PeriodControlCard({ value, onChange }: PeriodControlCardProps) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Controlo financeiro
          </p>

          <h3 className="mt-1 text-xl font-bold text-slate-950 dark:text-white">
            Em dia
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
          <CalendarDays className="h-5 w-5 text-blue-900 dark:text-blue-300" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {options.map((option) => {
          const active = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`rounded-2xl px-3 py-2 text-xs font-bold transition active:scale-95 ${
                active
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}