export const STORAGE_KEYS = {
  profile: "app-financas-profile",
  entradas: "app-financas-entradas",
  despesas: "app-financas-despesas",
  verbas: "app-financas-verbas",
  theme: "app-financas-theme",
};

export function readStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof localStorage === "undefined") {
      return fallback;
    }

    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T) {
  try {
    if (typeof localStorage === "undefined") {
      return;
    }

    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Se o navegador bloquear o LocalStorage, o app continua funcionando em memória.
  }
}

export function clearStorage() {
  if (typeof localStorage === "undefined") {
    return;
  }

  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}