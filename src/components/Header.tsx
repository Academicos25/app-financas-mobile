import { Bell } from "lucide-react";
import type { ModalType, UserProfile } from "../types/finance";
import { ProfileAvatar } from "./ProfileAvatar";
import { ThemeToggle } from "./ThemeToggle";

type HeaderProps = {
  layoutName: string;
  profile: UserProfile;
  darkMode: boolean;
  toggleDarkMode: () => void;
  onAction: (message: string) => void;
  onNotifications: () => void;
  openModal: (modal: ModalType) => void;
};

export function Header({
  layoutName,
  profile,
  darkMode,
  toggleDarkMode,
  onNotifications,
  openModal,
}: HeaderProps) {
  return (
    <div className="px-5 pt-11">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Meu Financeiro
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Gestão de verbas
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {layoutName}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

          <button
            type="button"
            onClick={onNotifications}
            className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100 transition hover:bg-slate-50 active:scale-95 dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700"
          >
            <Bell className="h-5 w-5 text-slate-700 dark:text-slate-200" />
          </button>

          <button
            type="button"
            onClick={() => openModal("perfil")}
            className="rounded-full transition active:scale-95"
            aria-label="Abrir perfil do utilizador"
          >
            <ProfileAvatar profile={profile} size="sm" />
          </button>
        </div>
      </div>
    </div>
  );
}