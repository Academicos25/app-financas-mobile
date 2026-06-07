import type { Despesa, Verba } from "../types/finance";

export function calcularTotalVerbas(verbas: Verba[]) {
  return verbas.reduce((total, verba) => total + Number(verba.total || 0), 0);
}

export function calcularTotalVerbasUsadas(verbas: Verba[]) {
  return verbas.reduce((total, verba) => total + Number(verba.usado || 0), 0);
}

export function adicionarVerba(
  verbas: Verba[],
  novaVerba: Omit<Verba, "id" | "usado">
): Verba[] {
  const verba: Verba = {
    id: Date.now(),
    nome: novaVerba.nome,
    total: Number(novaVerba.total),
    usado: 0,
  };

  return [verba, ...verbas];
}

export function aplicarValorNaVerba(verbas: Verba[], nomeVerba: string, valor: number) {
  return verbas.map((verba) =>
    verba.nome === nomeVerba
      ? {
          ...verba,
          usado: Number(verba.usado || 0) + Number(valor || 0),
        }
      : verba
  );
}

export function reverterValorNaVerba(verbas: Verba[], nomeVerba: string, valor: number) {
  return verbas.map((verba) =>
    verba.nome === nomeVerba
      ? {
          ...verba,
          usado: Math.max(0, Number(verba.usado || 0) - Number(valor || 0)),
        }
      : verba
  );
}

export function aplicarDespesaNaVerba(verbas: Verba[], despesa: Omit<Despesa, "id">) {
  return aplicarValorNaVerba(verbas, despesa.verba, Number(despesa.valor || 0));
}

export function reverterDespesaNaVerba(verbas: Verba[], despesa: Despesa) {
  return reverterValorNaVerba(verbas, despesa.verba, Number(despesa.valor || 0));
}