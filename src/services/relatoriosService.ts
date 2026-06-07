import type {
  Despesa,
  Entrada,
  Movimento,
  ReportCategoryTotal,
  ResumoFinanceiro,
  Verba,
} from "../types/finance";
import { getCurrentMonthKey, getItemMonthKey } from "../utils/date";
import { calcularTotalDespesas } from "./despesasService";
import { calcularTotalEntradas } from "./entradasService";
import { calcularTotalVerbas, calcularTotalVerbasUsadas } from "./verbasService";

export function criarMovimentos(entradas: Entrada[], despesas: Despesa[]): Movimento[] {
  const entradasMovimentos = entradas.map((entrada) => ({
    id: entrada.id,
    tipo: "entrada" as const,
    titulo: entrada.origem,
    valor: entrada.valor,
    data: entrada.data,
    dataISO: entrada.dataISO,
    categoria: entrada.categoria,
  }));

  const despesasMovimentos = despesas.map((despesa) => ({
    id: despesa.id,
    tipo: "saida" as const,
    titulo: despesa.titulo,
    valor: despesa.valor,
    data: despesa.data,
    dataISO: despesa.dataISO,
    categoria: despesa.categoria,
  }));

  return [...entradasMovimentos, ...despesasMovimentos].sort((a, b) => b.id - a.id);
}

export function calcularResumoFinanceiro(
  entradas: Entrada[],
  despesas: Despesa[],
  verbas: Verba[]
): ResumoFinanceiro {
  const totalEntradas = calcularTotalEntradas(entradas);
  const totalDespesas = calcularTotalDespesas(despesas);
  const saldo = totalEntradas - totalDespesas;
  const economia = Math.max(saldo, 0);

  const totalVerbas = calcularTotalVerbas(verbas);
  const totalVerbasUsadas = calcularTotalVerbasUsadas(verbas);

  const poupancaRegistada = despesas
    .filter((despesa) =>
      `${despesa.categoria} ${despesa.verba} ${despesa.titulo}`
        .toLowerCase()
        .includes("poup")
    )
    .reduce((sum, despesa) => sum + Number(despesa.valor || 0), 0);

  return {
    totalEntradas,
    totalDespesas,
    saldo,
    economia,
    poupancaRegistada,
    taxaEconomia: totalEntradas > 0 ? Math.round((economia / totalEntradas) * 100) : 0,
    totalVerbas,
    totalVerbasUsadas,
    execucaoVerbasPercentual:
      totalVerbas > 0 ? Math.round((totalVerbasUsadas / totalVerbas) * 100) : 0,
  };
}

export function obterMaiorDespesa(despesas: Despesa[]) {
  if (despesas.length === 0) return null;

  return [...despesas].sort((a, b) => Number(b.valor) - Number(a.valor))[0];
}

export function obterMesesDisponiveis(entradas: Entrada[], despesas: Despesa[]) {
  const meses = new Set<string>();

  entradas.forEach((entrada) => meses.add(getItemMonthKey(entrada.dataISO)));
  despesas.forEach((despesa) => meses.add(getItemMonthKey(despesa.dataISO)));

  if (meses.size === 0) {
    meses.add(getCurrentMonthKey());
  }

  return Array.from(meses).sort((a, b) => b.localeCompare(a));
}

export function filtrarEntradasPorMes(entradas: Entrada[], monthKey: string) {
  return entradas.filter((entrada) => getItemMonthKey(entrada.dataISO) === monthKey);
}

export function filtrarDespesasPorMes(despesas: Despesa[], monthKey: string) {
  return despesas.filter((despesa) => getItemMonthKey(despesa.dataISO) === monthKey);
}

function calcularPorCategoria<T extends { categoria: string; valor: number }>(
  items: T[]
): ReportCategoryTotal[] {
  const totals = items.reduce<Record<string, number>>((acc, item) => {
    const categoria = item.categoria || "Sem categoria";
    acc[categoria] = (acc[categoria] || 0) + Number(item.valor || 0);
    return acc;
  }, {});

  const maiorTotal = Math.max(...Object.values(totals), 0);

  return Object.entries(totals)
    .map(([categoria, total]) => ({
      categoria,
      total,
      percent: maiorTotal > 0 ? Math.round((total / maiorTotal) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total);
}

export function calcularGastosPorCategoria(despesas: Despesa[]) {
  return calcularPorCategoria(despesas);
}

export function calcularEntradasPorCategoria(entradas: Entrada[]) {
  return calcularPorCategoria(entradas);
}

export function calcularResumoMensal(
  entradas: Entrada[],
  despesas: Despesa[],
  verbas: Verba[],
  monthKey: string
) {
  const entradasMes = filtrarEntradasPorMes(entradas, monthKey);
  const despesasMes = filtrarDespesasPorMes(despesas, monthKey);

  const resumo = calcularResumoFinanceiro(entradasMes, despesasMes, verbas);

  return {
    ...resumo,
    entradasMes,
    despesasMes,
    gastosPorCategoria: calcularGastosPorCategoria(despesasMes),
    entradasPorCategoria: calcularEntradasPorCategoria(entradasMes),
    maiorDespesa: obterMaiorDespesa(despesasMes),
  };
}