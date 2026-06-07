import type { ModalType, UserProfile } from "../types/finance";
import { ProfileAvatar } from "./ProfileAvatar";

type ProfileCardProps = {
  profile: UserProfile;
  openModal: (modal: ModalType) => void;
};

export function ProfileCard({ profile, openModal }: ProfileCardProps) {
  return (
    <div className="mx-5 mt-5 overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-100">
      <div className="relative h-48 bg-slate-400">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="mb-5 overflow-hidden rounded-full bg-sky-100 shadow-xl">
            <ProfileAvatar profile={profile} size="lg" />
          </div>
          <div className="h-2 w-36 rounded-full bg-white/90" />
          <div className="mt-4 h-2 w-48 rounded-full bg-white/90" />
        </div>
      </div>

      <div className="px-5 pb-5 pt-6 text-center">
        <h2 className="text-xl font-bold text-slate-950">{profile.nome}</h2>
        <p className="mt-1 text-sm text-slate-500">{profile.email}</p>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-blue-900">{profile.cargo}</p>

        <button
          type="button"
          onClick={() => openModal("perfil")}
          className="mt-5 w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800 active:scale-95"
        >
          Editar perfil
        </button>
      </div>
    </div>
  );
}
