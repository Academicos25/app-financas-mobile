import type { UserProfile } from "../types/finance";

type ProfileAvatarProps = {
  profile: UserProfile;
  size?: "sm" | "md" | "lg";
};

export function ProfileAvatar({ profile, size = "md" }: ProfileAvatarProps) {
  const sizeClasses = {
    sm: "h-10 w-10 text-sm",
    md: "h-12 w-12 text-base",
    lg: "h-24 w-24 text-3xl",
  };

  if (profile.foto) {
    return (
      <img
        src={profile.foto}
        alt={profile.nome}
        className={`${sizeClasses[size]} rounded-full object-cover ring-4 ring-white shadow-lg`}
      />
    );
  }

  const initials = profile.nome
    .split(" ")
    .map((parte) => parte[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`${sizeClasses[size]} flex items-center justify-center rounded-full bg-blue-950 font-bold text-white ring-4 ring-white shadow-lg`}>
      {initials || "U"}
    </div>
  );
}
