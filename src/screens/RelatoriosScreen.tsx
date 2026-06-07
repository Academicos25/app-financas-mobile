import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  PiggyBank,
  Target,
  Wallet,
} from "lucide-react";
import type { Despesa, Entrada, Verba } from "../types/finance";
import { moeda } from "../utils/currency";
import { getCurrentMonthKey, getMonthLabel } from "../utils/date";
import { MonthlyBars } from "../components/MonthlyBars";
import {
  calcularResumoMensal,
  obterMesesDisponiveis,
} from "../services/relatoriosService";

type RelatoriosScreenProps = {
  entradas: Entrada[];
  despesas: Despesa[];
  verbas: Verba[];
  onAction: (message: string) => void;
};

export function RelatoriosScreen({
  entradas,
  despesas,
  verbas,
  onAction,
}: RelatoriosScreenProps) {
  const mesesDisponiveis = useMemo(
    () => obterMesesDisponiveis(entradas, despesas),
    [entradas, despesas]
  );

  const [selectedMonth, setSelectedMonth] = useState(
    mesesDisponiveis[0] ?? getCurrentMonthKey()
  );

  const resumo = useMemo(
    () => calcularResumoMensal(entradas, despesas, verbas, selectedMonth),
    [entradas, despesas, verbas, selectedMonth]
  );

  const maxResumo = Math.max(
    resumo.totalEntradas,
    resumo.totalDespesas,
    resumo.economia,
    resumo.poupancaRegistada,
    1
  );

  const barrasResumo = [
    {
      label: "Entradas",
      valor: resumo.totalEntradas,
      icon: ArrowDownLeft,
    },
    {
      label: "Saídas",
      valor: resumo.totalDespesas,
      icon: ArrowUpRight,
    },
    {
      label: "Economia",
      valor: resumo.economia,
      icon: PiggyBank,
    },
    {
      label: "Poupança",
      valor: resumo.poupancaRegistada,
      icon: Wallet,
    },
  ];

  return (
    <div className="px-5 pb-28 pt-5">
      <div className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-100">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Relatório mensal</p>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              {getMonthLabel(selectedMonth)}
            </h2>
          </div>

          <CalendarDays className="h-6 w-6 text-slate-700" />
        </div>

        <label className="mt-5 block">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            Selecionar mês
          </span>

          <select
            value={selectedMonth}
            onChange={(event) => setSelectedMonth(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-900 focus:bg-white"
          >
            {mesesDisponiveis.map((monthKey) => (
              <option key={monthKey} value={monthKey}>
                {getMonthLabel(monthKey)}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-6 space-y-4">
          {barrasResumo.map((item) => {
            const Icon = item.icon;
            const percent = Math.round((item.valor / maxResumo) * 100);

            return (
              <button
                type="button"
                key={item.label}
                onClick={() =>
                  onAction(`Relatório de ${item.label.toLowerCase()} aberto.`)
                }
                className="w-full text-left"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-blue-900" />
                    <span className="text-sm font-semibold text-slate-700">
                      {item.label}
                    </span>
                  </div>

                  <span className="text-sm font-bold text-slate-950">
                    {moeda(item.valor)}
                  </span>
                </div>

                <div className="h-3 rounded-full bg-slate-100">
                  <div
                    className="h-3 rounded-full bg-blue-950"
                    style={{
                      width: `${Math.max(percent, item.valor > 0 ? 8 : 0)}%`,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <ReportCard
          icon={ArrowDownLeft}
          label="Entradas"
          value={moeda(resumo.totalEntradas)}
          onClick={() => onAction("Total de entradas do mês aberto.")}
        />

        <ReportCard
          icon={ArrowUpRight}
          label="Saídas"
          value={moeda(resumo.totalDespesas)}
          onClick={() => onAction("Total de saídas do mês aberto.")}
        />

        <ReportCard
          icon={Target}
          label="Saldo"
          value={moeda(resumo.saldo)}
          onClick={() => onAction("Saldo do mês aberto.")}
        />

        <ReportCard
          icon={PiggyBank}
          label="Economia"
          value={`${moeda(resumo.economia)} · ${resumo.taxaEconomia}%`}
          onClick={() => onAction("Economia do mês aberta.")}
        />
      </div>

      <div className="mt-5">
        <MonthlyBars
          title="Gastos por categoria"
          items={resumo.gastosPorCategoria}
          emptyMessage="Não existem gastos registados neste mês."
        />
      </div>

      <div className="mt-5">
        <MonthlyBars
          title="Entradas por categoria"
          items={resumo.entradasPorCategoria}
          emptyMessage="Não existem entradas registadas neste mês."
        />
      </div>

      <div className="mt-5 rounded-[2rem] bg-slate-950 p-5 text-white shadow-xl">
        <p className="text-sm text-slate-300">Resumo inteligente</p>

        <p className="mt-2 text-lg font-semibold">
          {resumo.maiorDespesa
            ? `A maior saída do mês é ${resumo.maiorDespesa.titulo}, no valor de ${moeda(
                resumo.maiorDespesa.valor
              )}.`
            : "Ainda não existem saídas suficientes para gerar recomendações."}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/10 p-3">
            <p className="text-xs text-slate-300">Poupança registada</p>
            <p className="mt-1 font-bold">{moeda(resumo.poupancaRegistada)}</p>
          </div>

          <div className="rounded-2xl bg-white/10 p-3">
            <p className="text-xs text-slate-300">Execução das verbas</p>
            <p className="mt-1 font-bold">{resumo.execucaoVerbasPercentual}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

type ReportCardProps = {
  icon: React.ElementType;
  label: string;
  value: string;
  onClick: () => void;
};

function ReportCard({ icon: Icon, label, value, onClick }: ReportCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-slate-100 transition hover:bg-slate-50 active:scale-95"
    >
      <Icon className="h-5 w-5 text-slate-700" />

      <p className="mt-4 text-xs text-slate-500">{label}</p>

      <p className="mt-1 font-bold text-slate-950">{value}</p>
    </button>
  );
}