import type { Despesa } from "../types/finance";
import {
  formatDateLabel,
  gerarMesesEntreDatas,
  getCurrentDateISO,
} from "../utils/date";

export function calcularTotalDespesas(despesas: Despesa[]) {
  return despesas.reduce((total, despesa) => total + Number(despesa.valor || 0), 0);
}

export function criarDespesas(novaDespesa: Omit<Despesa, "id">): Despesa[] {
  const tipoPeriodo = novaDespesa.tipoPeriodo ?? "unico";
  const periodoId = `${Date.now()}-despesa`;

  if (
    tipoPeriodo === "mensal" &&
    novaDespesa.dataInicioISO &&
    novaDespesa.dataFimISO
  ) {
    const meses = gerarMesesEntreDatas(
      novaDespesa.dataInicioISO,
      novaDespesa.dataFimISO
    );

    return meses.map((dataISO, index) => ({
      id: Date.now() + index,
      titulo: novaDespesa.titulo,
      categoria: novaDespesa.categoria,
      valor: Number(novaDespesa.valor),
      data: formatDateLabel(dataISO),
      dataISO,
      verba: novaDespesa.verba,
      tipoPeriodo,
      dataInicioISO: novaDespesa.dataInicioISO,
      dataFimISO: novaDespesa.dataFimISO,
      periodoId,
    }));
  }

  const dataISO = novaDespesa.dataISO || getCurrentDateISO();

  return [
    {
      id: Date.now(),
      titulo: novaDespesa.titulo,
      categoria: novaDespesa.categoria,
      valor: Number(novaDespesa.valor),
      data: novaDespesa.data || formatDateLabel(dataISO),
      dataISO,
      verba: novaDespesa.verba,
      tipoPeriodo: "unico",
    },
  ];
}

export function adicionarDespesa(
  despesas: Despesa[],
  novaDespesa: Omit<Despesa, "id">
): Despesa[] {
  return [...criarDespesas(novaDespesa), ...despesas];
}

export function atualizarDespesa(despesas: Despesa[], despesaAtualizada: Despesa) {
  return despesas.map((despesa) =>
    despesa.id === despesaAtualizada.id ? despesaAtualizada : despesa
  );
}

export function removerDespesa(despesas: Despesa[], id: number) {
  return despesas.filter((despesa) => despesa.id !== id);
}

export function encontrarDespesaPorId(despesas: Despesa[], id: number) {
  return despesas.find((despesa) => despesa.id === id);
}