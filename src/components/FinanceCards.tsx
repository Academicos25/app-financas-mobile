import type { ElementType } from "react";
import { ArrowDownLeft, ArrowUpRight, CircleDollarSign, CreditCard, PieChart, Plus, Target, Wallet } from "lucide-react";
import type { Despesa, Entrada, Layout, ModalType, Movimento, Screen, Verba } from "../types/finance";
import { moeda } from "../utils/currency";
import { calcularResumoFinanceiro } from "../services/relatoriosService";
import { SectionTitle } from "./SectionTitle";

type MetricProps = {
  label: string;
  value: string;
};

function Metric({ label, value }: MetricProps) {
  return (
    <div className="rounded-2xl bg-white/10 p-3">
      <p className="text-[11px] text-amber-200/70">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

type SummaryCardsProps = {
  entradas: Entrada[];
  despesas: Despesa[];
  verbas: Verba[];
  variant?: Layout;
};

export function SummaryCards({ entradas, despesas, verbas, variant }: SummaryCardsProps) {
  const { totalEntradas, totalDespesas, totalVerbas, saldo } = calcularResumoFinanceiro(entradas, despesas, verbas);

  if (variant === "compacto") {
    return (
      <div className="mx-5 mt-5 rounded-3xl bg-orange-950 p-5 text-white shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-amber-200/70">Saldo disponível</p>
            <h2 className="mt-2 text-3xl font-bold">{moeda(saldo)}</h2>
          </div>
          <Wallet className="h-7 w-7 text-amber-200/70" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Metric label="Entradas" value={moeda(totalEntradas)} />
          <Metric label="Saídas" value={moeda(totalDespesas)} />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-5 mt-5 rounded-[2rem] bg-gradient-to-br from-orange-900 via-orange-950 to-stone-950 p-5 text-white shadow-xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-amber-200/70">Saldo atual</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight">{moeda(saldo)}</h2>
          <p className="mt-2 text-sm text-amber-200/70">Baseado nas entradas e saídas deste mês</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-3">
          <CircleDollarSign className="h-7 w-7" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <Metric label="Entradas" value={moeda(totalEntradas)} />
        <Metric label="Saídas" value={moeda(totalDespesas)} />
        <Metric label="Verbas" value={moeda(totalVerbas)} />
      </div>
    </div>
  );
}

type QuickActionsProps = {
  setActiveTab: (tab: Screen) => void;
  openModal: (modal: ModalType) => void;
};

export function QuickActions({ setActiveTab, openModal }: QuickActionsProps) {
  return (
    <div className="mx-5 mt-5 grid grid-cols-3 gap-3">
      <button
        type="button"
        onClick={() => {
          setActiveTab("entradas");
          openModal("entrada");
        }}
        className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50">
          <Plus className="h-5 w-5 text-emerald-700" />
        </div>
        <p className="text-sm font-semibold text-orange-950">Nova entrada</p>
      </button>

      <button
        type="button"
        onClick={() => {
          setActiveTab("despesas");
          openModal("despesa");
        }}
        className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50">
          <ArrowUpRight className="h-5 w-5 text-rose-700" />
        </div>
        <p className="text-sm font-semibold text-orange-950">Nova saída</p>
      </button>

      <button
        type="button"
        onClick={() => {
          setActiveTab("verbas");
          openModal("verba");
        }}
        className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100">
          <Target className="h-5 w-5 text-amber-900" />
        </div>
        <p className="text-sm font-semibold text-orange-950">Criar verba</p>
      </button>
    </div>
  );
}

type VerbasListProps = {
  verbas: Verba[];
  compact?: boolean;
  onAction?: (message: string) => void;
};

export function VerbasList({ verbas, compact = false, onAction }: VerbasListProps) {
  return (
    <div className="mt-6">
      <SectionTitle title="Verbas principais" action="Gerir" onAction={onAction} />
      <div className="space-y-3 px-5">
        {verbas.map((verba) => {
          const percent = verba.total > 0 ? Math.round((verba.usado / verba.total) * 100) : 0;
          return (
            <button
              type="button"
              key={verba.id}
              onClick={() => onAction?.(`Detalhes da verba: ${verba.nome}`)}
              className="w-full rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-orange-950">{verba.nome}</p>
                  <p className="mt-1 text-xs text-stone-500">
                    {moeda(verba.usado)} usados de {moeda(verba.total)}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${percent >= 90 ? "bg-rose-50 text-rose-700" : "bg-orange-100 text-orange-700"}`}>
                  {percent}%
                </span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-orange-100">
                <div className="h-2 rounded-full bg-orange-950" style={{ width: `${Math.min(percent, 100)}%` }} />
              </div>
              {!compact && (
                <div className="mt-3 flex items-center justify-between text-xs text-stone-500">
                  <span>Disponível: {moeda(verba.total - verba.usado)}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type MovimentosListProps = {
  movimentos: Movimento[];
  onAction?: (message: string) => void;
};

export function MovimentosList({ movimentos, onAction }: MovimentosListProps) {
  return (
    <div className="mt-6 pb-28">
      <SectionTitle title="Movimentos recentes" onAction={onAction} />
      <div className="space-y-3 px-5">
        {movimentos.slice(0, 5).map((movimento) => {
          const isEntrada = movimento.tipo === "entrada";
          return (
            <button
              type="button"
              key={`${movimento.tipo}-${movimento.id}`}
              onClick={() => onAction?.(`Detalhes do movimento: ${movimento.titulo}`)}
              className="flex w-full items-center justify-between rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${isEntrada ? "bg-emerald-50" : "bg-rose-50"}`}>
                  {isEntrada ? (
                    <ArrowDownLeft className="h-5 w-5 text-emerald-700" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5 text-rose-700" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-orange-950">{movimento.titulo}</p>
                  <p className="mt-1 text-xs text-stone-500">{movimento.categoria} · {movimento.data}</p>
                </div>
              </div>
              <p className={`font-bold ${isEntrada ? "text-emerald-700" : "text-orange-950"}`}>
                {isEntrada ? "+" : "-"}{moeda(movimento.valor)}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

type MiniStatusCardsProps = {
  onAction: (message: string) => void;
};

export function MiniStatusCards({ onAction }: MiniStatusCardsProps) {
  return (
    <div className="mx-5 mt-5 grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onAction("Controlo mensal selecionado.")}
        className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
      >
        <CreditCard className="h-6 w-6 text-orange-700" />
        <p className="mt-4 text-sm text-stone-500">Controlo mensal</p>
        <p className="mt-1 text-xl font-bold text-orange-950">Em dia</p>
      </button>
      <button
        type="button"
        onClick={() => onAction("Meta de poupança selecionada.")}
        className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
      >
        <Target className="h-6 w-6 text-orange-700" />
        <p className="mt-4 text-sm text-stone-500">Meta de poupança</p>
        <p className="mt-1 text-xl font-bold text-orange-950">75%</p>
      </button>
    </div>
  );
}

type ReportCardProps = {
  icon: ElementType;
  label: string;
  value: string;
  onClick: () => void;
};

export function ReportCard({ icon: Icon, label, value, onClick }: ReportCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-orange-100 transition hover:bg-orange-50 active:scale-95"
    >
      <Icon className="h-5 w-5 text-orange-700" />
      <p className="mt-4 text-xs text-stone-500">{label}</p>
      <p className="mt-1 font-bold text-orange-950">{value}</p>
    </button>
  );
}

export { PieChart };
