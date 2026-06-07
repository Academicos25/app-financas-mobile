import { useMemo, useState } from "react";
import { CalendarDays, Edit, Plus, Search, Trash2 } from "lucide-react";

import type { Despesa, ModalType } from "../types/finance";
import { moeda } from "../utils/currency";
import { CategorySearch } from "../components/CategorySearch";
import { CategoryIcon } from "../components/CategoryIcon";
import { calcularTotalDespesas } from "../services/despesasService";

type DespesasScreenProps = {
  despesas: Despesa[];
  openModal: (modal: ModalType) => void;
  onEdit: (despesa: Despesa) => void;
  onDelete: (id: number) => void;
  onAction: (message: string) => void;
};

export function DespesasScreen({
  despesas,
  openModal,
  onEdit,
  onDelete,
  onAction,
}: DespesasScreenProps) {
  const [categoryQuery, setCategoryQuery] = useState("");

  const filteredDespesas = useMemo(() => {
    const query = categoryQuery.trim().toLowerCase();

    if (!query) {
      return despesas;
    }

    return despesas.filter((despesa) =>
      `${despesa.categoria} ${despesa.verba} ${despesa.titulo}`
        .toLowerCase()
        .includes(query)
    );
  }, [despesas, categoryQuery]);

  const totalDespesas = calcularTotalDespesas(despesas);
  const totalFiltrado = calcularTotalDespesas(filteredDespesas);

  return (
    <div className="px-5 pb-28 pt-5">
      <CategorySearch
        value={categoryQuery}
        onChange={setCategoryQuery}
        categories={despesas.map((despesa) => despesa.categoria)}
        placeholder="Pesquisar saída por categoria"
      />

      <div className="mt-5 rounded-[2rem] bg-slate-950 p-5 text-white shadow-xl dark:bg-blue-950">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-300">Total de saídas</p>
            <h2 className="mt-2 text-4xl font-bold">{moeda(totalDespesas)}</h2>
          </div>

          <Search className="h-6 w-6 text-slate-300" />
        </div>

        {categoryQuery && (
          <div className="mt-4 rounded-2xl bg-white/10 p-3">
            <p className="text-xs text-slate-300">Resultado filtrado</p>
            <p className="mt-1 text-lg font-bold">{moeda(totalFiltrado)}</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => openModal("despesa")}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-bold text-slate-950 transition active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Registrar nova saída
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {filteredDespesas.length === 0 ? (
          <div className="rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Nenhuma saída encontrada para esta pesquisa.
            </p>
          </div>
        ) : (
          filteredDespesas.map((despesa) => (
            <div
              key={despesa.id}
              className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800"
            >
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onEdit(despesa)}
                  className="flex flex-1 items-start gap-3 text-left"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-950">
                    <CategoryIcon category={despesa.categoria} type="saida" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-950 dark:text-white">
                      {despesa.titulo}
                    </p>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {despesa.categoria} · {despesa.verba}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <CalendarDays className="h-3 w-3" />
                        {despesa.data}
                      </span>

                      {despesa.tipoPeriodo === "mensal" && (
                        <span className="rounded-full bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          Recorrente mensal
                        </span>
                      )}
                    </div>

                    <p className="mt-2 font-bold text-slate-950 dark:text-white">
                      -{moeda(despesa.valor)}
                    </p>
                  </div>
                </button>

                <div className="flex shrink-0 flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onEdit(despesa);
                      onAction(`Editar saída: ${despesa.titulo}`);
                    }}
                    className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 active:scale-95 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-blue-950 dark:hover:text-blue-300"
                    aria-label={`Editar saída ${despesa.titulo}`}
                  >
                    <Edit className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(despesa.id)}
                    className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-rose-50 hover:text-rose-700 active:scale-95 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-rose-950 dark:hover:text-rose-300"
                    aria-label={`Apagar saída ${despesa.titulo}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}