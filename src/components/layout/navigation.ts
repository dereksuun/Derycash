import {
  Banknote,
  BarChart3,
  CreditCard,
  FileText,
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
  group: "Entender" | "Registrar" | "Planejar" | "Sistema";
};

export const appNavItems: AppNavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    description: "Sua grana livre, riscos e proximos movimentos.",
    icon: Gauge,
    group: "Entender"
  },
  {
    href: "/relatorios",
    label: "Relatorios",
    description: "Analise por periodo e exportacao PDF.",
    icon: FileText,
    group: "Entender"
  },
  {
    href: "/indicadores",
    label: "Indicadores",
    description: "Selic, IPCA, CDI e radar financeiro.",
    icon: TrendingUp,
    group: "Entender"
  },
  {
    href: "/rendas",
    label: "Rendas",
    description: "Entradas extras, freelas e dinheiro recebido.",
    icon: Banknote,
    group: "Registrar"
  },
  {
    href: "/contas",
    label: "Contas",
    description: "Boletos, mensalidades e compromissos recorrentes.",
    icon: ReceiptText,
    group: "Registrar"
  },
  {
    href: "/cartoes",
    label: "Cartoes",
    description: "Cartoes, compras, faturas e parcelas.",
    icon: CreditCard,
    group: "Registrar"
  },
  {
    href: "/gastos",
    label: "Gastos",
    description: "Despesas avulsas do dia a dia.",
    icon: BarChart3,
    group: "Registrar"
  },
  {
    href: "/metas",
    label: "Metas",
    description: "Cofrinhos e objetivos financeiros.",
    icon: PiggyBank,
    group: "Planejar"
  },
  {
    href: "/posso-gastar",
    label: "Posso gastar?",
    description: "Simule uma compra antes de decidir.",
    icon: ShieldCheck,
    group: "Planejar"
  },
  {
    href: "/investimentos",
    label: "Investimentos",
    description: "Carteira, simulacoes, analises e importacoes.",
    icon: Landmark,
    group: "Planejar"
  },
  {
    href: "/configuracoes",
    label: "Configuracoes",
    description: "Conta, preferencias e atalhos do app.",
    icon: Settings,
    group: "Sistema"
  }
];

export const adminNavItems: AppNavItem[] = [
  {
    href: "/admin/users",
    label: "Admin",
    description: "Usuarios, acessos e senha temporaria.",
    icon: UsersRound,
    group: "Sistema"
  }
];

const allNavItems = [...appNavItems, ...adminNavItems];

export const appNavSections = [
  {
    label: "Entender",
    items: appNavItems.filter((item) => item.group === "Entender")
  },
  {
    label: "Registrar",
    items: appNavItems.filter((item) => item.group === "Registrar")
  },
  {
    label: "Planejar",
    items: appNavItems.filter((item) => item.group === "Planejar")
  },
  {
    label: "Sistema",
    items: [...appNavItems, ...adminNavItems].filter((item) => item.group === "Sistema")
  }
];

export function getActiveNavItem(pathname: string) {
  return allNavItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)) ?? appNavItems[0];
}
