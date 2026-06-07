import {
  Banknote,
  BriefcaseBusiness,
  Bus,
  Droplets,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Lightbulb,
  PiggyBank,
  ShoppingBasket,
  Wallet,
} from "lucide-react";

type FinanceIconProps = {
  category: string;
  className?: string;
};

export function FinanceIcon({ category, className = "h-5 w-5" }: FinanceIconProps) {
  const value = category.toLowerCase();

  if (value.includes("casa") || value.includes("renda")) {
    return <Home className={className} />;
  }

  if (value.includes("salário") || value.includes("salario")) {
    return <Banknote className={className} />;
  }

  if (value.includes("projeto") || value.includes("serviço") || value.includes("servico")) {
    return <BriefcaseBusiness className={className} />;
  }

  if (value.includes("energia") || value.includes("luz")) {
    return <Lightbulb className={className} />;
  }

  if (value.includes("água") || value.includes("agua")) {
    return <Droplets className={className} />;
  }

  if (value.includes("transporte")) {
    return <Bus className={className} />;
  }

  if (value.includes("alimentação") || value.includes("alimentacao")) {
    return <ShoppingBasket className={className} />;
  }

  if (value.includes("poupança") || value.includes("poupanca") || value.includes("economia")) {
    return <PiggyBank className={className} />;
  }

  if (value.includes("educação") || value.includes("educacao")) {
    return <GraduationCap className={className} />;
  }

  if (value.includes("saúde") || value.includes("saude")) {
    return <HeartPulse className={className} />;
  }

  if (value.includes("banco")) {
    return <Landmark className={className} />;
  }

  return <Wallet className={className} />;
}