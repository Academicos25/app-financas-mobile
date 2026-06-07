import {
  Briefcase,
  Car,
  Droplets,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Lightbulb,
  Package,
  Utensils,
  Wallet,
  Zap,
} from "lucide-react";

type CategoryIconProps = {
  category: string;
  type?: "entrada" | "saida";
};

export function CategoryIcon({ category, type = "saida" }: CategoryIconProps) {
  const normalized = category.toLowerCase();

  const iconClass =
    type === "entrada"
      ? "h-5 w-5 text-emerald-700 dark:text-emerald-300"
      : "h-5 w-5 text-blue-900 dark:text-blue-300";

  if (normalized.includes("casa") || normalized.includes("renda")) {
    return <Home className={iconClass} />;
  }

  if (normalized.includes("projeto")) {
    return <Briefcase className={iconClass} />;
  }

  if (normalized.includes("salário") || normalized.includes("salario")) {
    return <Landmark className={iconClass} />;
  }

  if (normalized.includes("energia") || normalized.includes("luz")) {
    return <Zap className={iconClass} />;
  }

  if (normalized.includes("água") || normalized.includes("agua")) {
    return <Droplets className={iconClass} />;
  }

  if (normalized.includes("transporte") || normalized.includes("carro")) {
    return <Car className={iconClass} />;
  }

  if (normalized.includes("aliment")) {
    return <Utensils className={iconClass} />;
  }

  if (normalized.includes("educ")) {
    return <GraduationCap className={iconClass} />;
  }

  if (normalized.includes("saúde") || normalized.includes("saude")) {
    return <HeartPulse className={iconClass} />;
  }

  if (normalized.includes("poup")) {
    return <Wallet className={iconClass} />;
  }

  if (normalized.includes("serviço") || normalized.includes("servico")) {
    return <Package className={iconClass} />;
  }

  return <Lightbulb className={iconClass} />;
}