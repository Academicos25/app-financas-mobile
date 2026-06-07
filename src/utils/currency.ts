export function moeda(valor: number) {
  return new Intl.NumberFormat("pt-CV", {
    style: "currency",
    currency: "CVE",
    maximumFractionDigits: 0,
  }).format(valor);
}

export function hojeFormatado() {
  return "Hoje";
}
