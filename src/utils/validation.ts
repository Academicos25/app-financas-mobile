export type ValidationResult = {
  valid: boolean;
  errors: string[];
};

export function isEmpty(value: string) {
  return value.trim().length === 0;
}

export function isPositiveNumber(value: string | number) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) && numberValue > 0;
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function normalizeText(value: string) {
  return value.trim().toLowerCase();
}

export function validateEntrada(data: {
  origem: string;
  categoria: string;
  valor: string;
}): ValidationResult {
  const errors: string[] = [];

  if (isEmpty(data.origem)) {
    errors.push("Informe a origem da entrada.");
  }

  if (isEmpty(data.categoria)) {
    errors.push("Informe a categoria da entrada.");
  }

  if (!isPositiveNumber(data.valor)) {
    errors.push("Informe um valor de entrada maior que zero.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateDespesa(data: {
  titulo: string;
  categoria: string;
  verba: string;
  valor: string;
}): ValidationResult {
  const errors: string[] = [];

  if (isEmpty(data.titulo)) {
    errors.push("Informe a descrição da saída.");
  }

  if (isEmpty(data.categoria)) {
    errors.push("Informe a categoria da saída.");
  }

  if (isEmpty(data.verba)) {
    errors.push("Associe a saída a uma verba.");
  }

  if (!isPositiveNumber(data.valor)) {
    errors.push("Informe um valor de saída maior que zero.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateVerba(data: {
  nome: string;
  valor: string;
  nomesExistentes: string[];
}): ValidationResult {
  const errors: string[] = [];

  if (isEmpty(data.nome)) {
    errors.push("Informe o nome da verba.");
  }

  if (!isPositiveNumber(data.valor)) {
    errors.push("Informe um limite mensal maior que zero.");
  }

  const nomeNormalizado = normalizeText(data.nome);

  const verbaExiste = data.nomesExistentes.some(
    (nome) => normalizeText(nome) === nomeNormalizado
  );

  if (verbaExiste) {
    errors.push("Já existe uma verba com este nome.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validatePerfil(data: {
  nome: string;
  email: string;
  cargo: string;
  foto: string;
}): ValidationResult {
  const errors: string[] = [];

  if (isEmpty(data.nome)) {
    errors.push("Informe o nome do utilizador.");
  }

  if (isEmpty(data.email)) {
    errors.push("Informe o email do utilizador.");
  }

  if (!isEmpty(data.email) && !isValidEmail(data.email)) {
    errors.push("Informe um email válido.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}