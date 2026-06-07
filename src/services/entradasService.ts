import type { Entrada } from "../types/finance";
import {
  formatDateLabel,
  gerarMesesEntreDatas,
  getCurrentDateISO,
} from "../utils/date";

export function calcularTotalEntradas(entradas: Entrada[]) {
  return entradas.reduce((total, entrada) => total + Number(entrada.valor || 0), 0);
}

export function criarEntradas(novaEntrada: Omit<Entrada, "id">): Entrada[] {
  const tipoPeriodo = novaEntrada.tipoPeriodo ?? "unico";
  const periodoId = `${Date.now()}-entrada`;

  if (
    tipoPeriodo === "mensal" &&
    novaEntrada.dataInicioISO &&
    novaEntrada.dataFimISO
  ) {
    const meses = gerarMesesEntreDatas(
      novaEntrada.dataInicioISO,
      novaEntrada.dataFimISO
    );

    return meses.map((dataISO, index) => ({
      id: Date.now() + index,
      origem: novaEntrada.origem,
      categoria: novaEntrada.categoria,
      valor: Number(novaEntrada.valor),
      data: formatDateLabel(dataISO),
      dataISO,
      tipoPeriodo,
      dataInicioISO: novaEntrada.dataInicioISO,
      dataFimISO: novaEntrada.dataFimISO,
      periodoId,
    }));
  }

  const dataISO = novaEntrada.dataISO || getCurrentDateISO();

  return [
    {
      id: Date.now(),
      origem: novaEntrada.origem,
      categoria: novaEntrada.categoria,
      valor: Number(novaEntrada.valor),
      data: novaEntrada.data || formatDateLabel(dataISO),
      dataISO,
      tipoPeriodo: "unico",
    },
  ];
}

export function adicionarEntrada(
  entradas: Entrada[],
  novaEntrada: Omit<Entrada, "id">
): Entrada[] {
  return [...criarEntradas(novaEntrada), ...entradas];
}

export function atualizarEntrada(entradas: Entrada[], entradaAtualizada: Entrada) {
  return entradas.map((entrada) =>
    entrada.id === entradaAtualizada.id ? entradaAtualizada : entrada
  );
}

export function removerEntrada(entradas: Entrada[], id: number) {
  return entradas.filter((entrada) => entrada.id !== id);
}