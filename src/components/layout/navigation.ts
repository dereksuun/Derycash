import {
  Banknote,
  BarChart3,
  CreditCard,
  Gauge,
  Landmark,
  PiggyBank,
  ReceiptText,
  Settings,
  ShieldCheck,
  UsersRound,
  TrendingUp,
  type LucideIcon
} from "lucide-react";

export type AppNavItem = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

export const appNavItems: AppNavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    description: "Sua grana livre, riscos e proximos movimentos.",
    icon: Gauge
  },
  {
    href: "/rendas",
    label: "Rendas",
    description: "Entradas extras, freelas e dinheiro recebido.",
    icon: Banknote
  },
  {
    href: "/contas",
    label: "Contas",
    description: "Boletos, mensalidades e compromissos recorrentes.",
    icon: ReceiptText
  },
  {
    href: "/cartoes",
    label: "Cartoes",
    description: "Cartoes, compras, faturas e parcelas.",
    icon: CreditCard
  },
  {
    href: "/gastos",
    label: "Gastos",
    description: "Despesas avulsas do dia a dia.",
    icon: BarChart3
  },
  {
    href: "/metas",
    label: "Metas",
    description: "Cofrinhos e objetivos financeiros.",
    icon: PiggyBank
  },
  {
    href: "/posso-gastar",
    label: "Posso gastar?",
    description: "Simule uma compra antes de decidir.",
    icon: ShieldCheck
  },
  {
    href: "/investimentos",
    label: "Investimentos",
    description: "Carteira, simulacoes, analises e importacoes.",
    icon: Landmark
  },
  {
    href: "/indicadores",
    label: "Indicadores",
    description: "Selic, IPCA, CDI e radar financeiro.",
    icon: TrendingUp
  },
  {
    href: "/configuracoes",
    label: "Configuracoes",
    description: "Conta, preferencias e atalhos do app.",
    icon: Settings
  }
];

export const adminNavItems: AppNavItem[] = [
  {
    href: "/admin/users",
    label: "Admin",
    description: "Usuarios, acessos e senha temporaria.",
    icon: UsersRound
  }
];

const allNavItems = [...appNavItems, ...adminNavItems];

export function getActiveNavItem(pathname: string) {
  return allNavItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)) ?? appNavItems[0];
}
