import { Plus } from "lucide-react";
import type { ModalType, Verba } from "../types/finance";
import { moeda } from "../utils/currency";
import { calcularResumoFinanceiro } from "../services/relatoriosService";
import { VerbasList } from "../components/FinanceCards";

type VerbasScreenProps = {
  verbas: Verba[];
  openModal: (modal: ModalType) => void;
  onAction: (message: string) => void;
};

export function VerbasScreen({ verbas, openModal, onAction }: VerbasScreenProps) {
  const { totalVerbas: total, totalVerbasUsadas: usado, execucaoVerbasPercentual: percent } = calcularResumoFinanceiro([], [], verbas);

  return (
    <div className="pb-28 pt-5">
      <div className="mx-5 rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Execução das verbas</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-950">{percent}%</h2>
          </div>
          <button
            type="button"
            onClick={() => openModal("verba")}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-950 text-white transition active:scale-95"
          >
            <Plus className="h-7 w-7" />
          </button>
        </div>
        <div className="mt-5 h-3 rounded-full bg-slate-100">
          <div className="h-3 rounded-full bg-slate-950" style={{ width: `${Math.min(percent, 100)}%` }} />
        </div>
        <div className="mt-3 flex justify-between text-xs text-slate-500">
          <span>Usado: {moeda(usado)}</span>
          <span>Total: {moeda(total)}</span>
        </div>
      </div>
      <VerbasList verbas={verbas} onAction={onAction} />
    </div>
  );
}
