import type { ElementType } from "react";

export type Screen = "inicio" | "entradas" | "despesas" | "verbas" | "relatorios";

export type Layout = "executivo" | "cartoes" | "compacto";

export type ModalType = null | "entrada" | "despesa" | "verba" | "perfil";

export type ThemeMode = "light" | "dark";

export type ControlPeriod = "mensal" | "trimestral" | "anual";

export type PeriodType = "unico" | "mensal";

export type Entrada = {
  id: number;
  origem: string;
  categoria: string;
  valor: number;
  data: string;
  dataISO?: string;
  tipoPeriodo?: PeriodType;
  dataInicioISO?: string;
  dataFimISO?: string;
  periodoId?: string;
};

export type Despesa = {
  id: number;
  titulo: string;
  categoria: string;
  valor: number;
  data: string;
  dataISO?: string;
  verba: string;
  tipoPeriodo?: PeriodType;
  dataInicioISO?: string;
  dataFimISO?: string;
  periodoId?: string;
};

export type Verba = {
  id: number;
  nome: string;
  usado: number;
  total: number;
};

export type Movimento = {
  id: number;
  tipo: "entrada" | "saida";
  titulo: string;
  valor: number;
  data: string;
  dataISO?: string;
  categoria: string;
};

export type UserProfile = {
  nome: string;
  email: string;
  cargo: string;
  foto: string;
};

export type LayoutOption = {
  id: Layout;
  nome: string;
  descricao: string;
};

export type NavTab = {
  id: Screen;
  label: string;
  icon: ElementType;
};

export type ReportCategoryTotal = {
  categoria: string;
  total: number;
  percent: number;
};

export type ResumoFinanceiro = {
  totalEntradas: number;
  totalDespesas: number;
  saldo: number;
  economia: number;
  poupancaRegistada: number;
  taxaEconomia: number;
  totalVerbas: number;
  totalVerbasUsadas: number;
  execucaoVerbasPercentual: number;
};