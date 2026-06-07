import { Settings } from "lucide-react";
import { layouts } from "../data/initialData";
import type { Layout } from "../types/finance";

type LayoutSelectorProps = {
  selectedLayout: Layout;
  setSelectedLayout: (layout: Layout) => void;
  onAction: (message: string) => void;
};

export function LayoutSelector({ selectedLayout, setSelectedLayout, onAction }: LayoutSelectorProps) {
  return (
    <div className="mx-auto mb-6 w-full max-w-5xl rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Escolha visual para aprovação</h2>
          <p className="text-sm text-slate-500">Protótipo organizado por componentes, com armazenamento local.</p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-600">
          <Settings className="h-4 w-4" /> Estrutura profissional
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {layouts.map((layout) => {
          const active = selectedLayout === layout.id;
          return (
            <button
              type="button"
              key={layout.id}
              onClick={() => {
                setSelectedLayout(layout.id);
                onAction(`Layout selecionado: ${layout.nome}`);
              }}
              className={`rounded-3xl border p-4 text-left transition active:scale-95 ${
                active
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
              }`}
            >
              <p className="font-bold">{layout.nome}</p>
              <p className={`mt-1 text-sm ${active ? "text-slate-300" : "text-slate-500"}`}>{layout.descricao}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
