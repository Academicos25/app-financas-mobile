import type { UserProfile } from "../types/finance";

export function atualizarPerfil(profile: UserProfile): UserProfile {
  return {
    nome: profile.nome.trim(),
    email: profile.email.trim(),
    cargo: profile.cargo.trim(),
    foto: profile.foto.trim(),
  };
}
