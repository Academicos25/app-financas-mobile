import { ArrowDownLeft, ArrowUpRight, BarChart3, Home, Wallet } from "lucide-react";
import type { Despesa, Entrada, LayoutOption, NavTab, UserProfile, Verba } from "../types/finance";

export const layouts: LayoutOption[] = [
  {
    id: "executivo",
    nome: "Layout Executivo",
    descricao: "Mais limpo, institucional e direto para gestão mensal.",
  },
  {
    id: "cartoes",
    nome: "Layout Cartões",
    descricao: "Mais visual, com foco em cartões grandes e leitura rápida.",
  },
  {
    id: "compacto",
    nome: "Layout Compacto",
    descricao: "Mais simples, leve e focado em lançamentos rápidos.",
  },
];

export const tabs: NavTab[] = [
  { id: "inicio", label: "Início", icon: Home },
  { id: "entradas", label: "Entradas", icon: ArrowDownLeft },
  { id: "despesas", label: "Saídas", icon: ArrowUpRight },
  { id: "verbas", label: "Verbas", icon: Wallet },
  { id: "relatorios", label: "Relatórios", icon: BarChart3 },
];

export const initialProfile: UserProfile = {
  nome: "Nha Patron",
  email: "nhapatron@email.com",
  cargo: "Gestor financeiro pessoal",
  foto: "",
};

export const initialEntradas: Entrada[] = [
  {
    id: 1,
    origem: "Salário",
    categoria: "Rendimento fixo",
    valor: 85000,
    data: "10 Maio",
    dataISO: "2026-05-10",
  },
  {
    id: 2,
    origem: "Projeto audiovisual",
    categoria: "Serviço",
    valor: 45000,
    data: "08 Maio",
    dataISO: "2026-05-08",
  },
  {
    id: 3,
    origem: "Consultoria",
    categoria: "Extra",
    valor: 18000,
    data: "05 Maio",
    dataISO: "2026-05-05",
  },
];

export const initialDespesas: Despesa[] = [
  {
    id: 1,
    titulo: "Supermercado",
    categoria: "Alimentação",
    valor: 6200,
    data: "12 Maio",
    dataISO: "2026-05-12",
    verba: "Alimentação",
  },
  {
    id: 2,
    titulo: "Transporte urbano",
    categoria: "Transporte",
    valor: 1800,
    data: "11 Maio",
    dataISO: "2026-05-11",
    verba: "Transporte",
  },
  {
    id: 3,
    titulo: "Renda de casa",
    categoria: "Casa",
    valor: 28000,
    data: "05 Maio",
    dataISO: "2026-05-05",
    verba: "Casa",
  },
  {
    id: 4,
    titulo: "Poupança mensal",
    categoria: "Poupança",
    valor: 30000,
    data: "03 Maio",
    dataISO: "2026-05-03",
    verba: "Poupança",
  },
];

export const initialVerbas: Verba[] = [
  { id: 1, nome: "Casa", usado: 28000, total: 35000 },
  { id: 2, nome: "Transporte", usado: 1800, total: 12000 },
  { id: 3, nome: "Alimentação", usado: 6200, total: 25000 },
  { id: 4, nome: "Poupança", usado: 30000, total: 40000 },
];