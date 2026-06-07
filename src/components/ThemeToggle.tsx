import { Moon, Sun } from "lucide-react";

type ThemeToggleProps = {
  darkMode: boolean;
  toggleDarkMode: () => void;
};

export function ThemeToggle({ darkMode, toggleDarkMode }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100 transition hover:bg-slate-50 active:scale-95 dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700"
      aria-label={darkMode ? "Ativar modo claro" : "Ativar modo escuro"}
    >
      {darkMode ? (
        <Sun className="h-5 w-5 text-amber-300" />
      ) : (
        <Moon className="h-5 w-5 text-slate-700" />
      )}
    </button>
  );
}