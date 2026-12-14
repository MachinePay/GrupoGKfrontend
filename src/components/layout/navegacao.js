import {
  ArrowLeftRight,
  BarChart3,
  CalendarCheck,
  ClipboardCheck,
  Coins,
  Cpu,
  CreditCard,
  Landmark,
  LayoutDashboard,
  MonitorCog,
  PieChart,
  Settings,
} from "lucide-react";

// Menu em grupos. Itens com "filhos" abrem um submenu (ex.: SelfMachine).
export const NAV_GRUPOS = [
  {
    chave: "NAV_GRUPO_VISAO",
    titulo: "Visão geral",
    itens: [
      { to: "/", chave: "NAV_DASHBOARD", label: "Dashboard", Icon: LayoutDashboard },
      { to: "/analytics", chave: "NAV_ANALYTICS", label: "Analytics", Icon: BarChart3 },
      { to: "/relatorios", chave: "NAV_RELATORIOS", label: "Relatórios", Icon: PieChart },
    ],
  },
  {
    chave: "NAV_GRUPO_FINANCEIRO",
    titulo: "Financeiro",
    itens: [
      { to: "/lancamentos", chave: "NAV_LANCAMENTOS", label: "Lançamentos", Icon: ArrowLeftRight },
      { to: "/calendario", chave: "NAV_CALENDARIO", label: "Calendário", Icon: CalendarCheck },
      { to: "/conciliacao", chave: "NAV_CONCILIACAO", label: "Conciliação", Icon: ClipboardCheck },
      { to: "/bancos", chave: "NAV_BANCOS", label: "Bancos", Icon: Landmark },
    ],
  },
  {
    chave: "NAV_GRUPO_PRODUTOS",
    titulo: "Produtos",
    itens: [
      {
        to: "/selfmachine",
        chave: "NAV_SELFMACHINE",
        label: "SelfMachine",
        Icon: MonitorCog,
        filhos: [
          { to: "/selfmachine", chave: "NAV_SELFMACHINE_CONTRATOS", label: "Contratos" },
          { to: "/selfmachine/cobranca", chave: "NAV_SELFMACHINE_COBRANCA", label: "Cobrança" },
        ],
      },
      { to: "/machinepay", chave: "NAV_MACHINEPAY", label: "Machine Pay", Icon: CreditCard },
      { to: "/compactpay", chave: "NAV_COMPACTPAY", label: "CompactPay", Icon: Cpu },
      { to: "/machinecoin", chave: "NAV_MACHINECOIN", label: "MachineCoin", Icon: Coins },
    ],
  },
  {
    chave: "NAV_GRUPO_SISTEMA",
    titulo: "Sistema",
    itens: [
      { to: "/configuracoes", chave: "NAV_CONFIGURACOES", label: "Configurações", Icon: Settings },
    ],
  },
];

