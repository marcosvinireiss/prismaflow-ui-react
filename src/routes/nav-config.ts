import type { NavItem } from "@/layout/components/sidebar/Sidebar";

export const navData: NavItem[] = [
  { title: "Início", path: "/admin", icon: "Home" },
  { title: "Marcas", path: "/brands", icon: "Tag" },
  { title: "Produtos", path: "/products", icon: "Glasses" },
  { title: "Serviços", path: "/services", icon: "Wrench" },
  {
    title: "Clientes",
    icon: "Users",
    children: [
      {
        title: "Todos os Clientes",
        path: "/clients",
        icon: "Users",
      },
      {
        title: "Aniversariantes",
        path: "/clients-birthday",
        icon: "Cake",
      },
      {
        title: "Receitas Vencidas",
        path: "/expiring-prescriptions",
        icon: "FileWarning",
      },
    ],
  },
  { title: "Vendas", path: "/sales", icon: "ShoppingBag" },
  {
    title: "Pagamentos",
    icon: "CreditCard",
    children: [
      {
        title: "Todos os Pagamentos",
        path: "/payments",
        icon: "Receipt",
      },
      {
        title: "Parcelas Vencidas",
        path: "/overdue-installments",
        icon: "CalendarClock",
      },
    ],
  },
  {
    title: "Despesas",
    path: "/expenses",
    icon: "TrendingDown",
  },
  { title: "Balanço", path: "/dashboard", icon: "BarChart2" },
];
