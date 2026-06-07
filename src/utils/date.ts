const mesesPt = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

export function getCurrentDateISO() {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function getCurrentMonthKey() {
  return getCurrentDateISO().slice(0, 7);
}

export function formatDateLabel(dateISO: string) {
  const [year, month, day] = dateISO.split("-").map(Number);

  if (!year || !month || !day) {
    return "Hoje";
  }

  return `${pad2(day)} ${mesesPt[month - 1]}`;
}

export function getMonthLabel(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);

  if (!year || !month) {
    return "Mês atual";
  }

  return `${mesesPt[month - 1]} ${year}`;
}

export function getItemMonthKey(dataISO?: string) {
  if (dataISO && /^\d{4}-\d{2}-\d{2}$/.test(dataISO)) {
    return dataISO.slice(0, 7);
  }

  return getCurrentMonthKey();
}

export function getYearKey(dataISO?: string) {
  return getItemMonthKey(dataISO).slice(0, 4);
}

export function gerarMesesEntreDatas(dataInicioISO: string, dataFimISO: string) {
  const inicio = new Date(`${dataInicioISO}T00:00:00`);
  const fim = new Date(`${dataFimISO}T00:00:00`);

  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fim.getTime())) {
    return [];
  }

  const meses: string[] = [];
  const atual = new Date(inicio.getFullYear(), inicio.getMonth(), 1);
  const limite = new Date(fim.getFullYear(), fim.getMonth(), 1);

  while (atual <= limite) {
    const year = atual.getFullYear();
    const month = pad2(atual.getMonth() + 1);
    meses.push(`${year}-${month}-01`);
    atual.setMonth(atual.getMonth() + 1);
  }

  return meses;
}