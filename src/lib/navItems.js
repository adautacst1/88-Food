// Itens de navegacao inferior por perfil (usados pelo BottomNavigation).
const CLIENT_NAV = [
  { href: "/cliente", label: "Início", icon: "bi-house" },
  { href: "/cliente/restaurantes", label: "Restaurantes", icon: "bi-shop" },
  { href: "/cliente/carrinho", label: "Carrinho", icon: "bi-cart3" },
  { href: "/cliente/pedidos", label: "Pedidos", icon: "bi-receipt" },
  { href: "/cliente/perfil", label: "Perfil", icon: "bi-person" },
];

const RESTAURANTE_NAV = [
  { href: "/restaurante", label: "Painel", icon: "bi-house" },
  { href: "/restaurante/produtos", label: "Produtos", icon: "bi-basket" },
  { href: "/restaurante/pedidos", label: "Pedidos", icon: "bi-receipt" },
  { href: "/restaurante/analytics", label: "Análises", icon: "bi-graph-up" },
  { href: "/restaurante/meu-restaurante", label: "Minha Loja", icon: "bi-shop" },
];

const ADMIN_NAV = [
  { href: "/admin", label: "Painel", icon: "bi-house" },
  { href: "/admin/solicitacoes", label: "Solicitações", icon: "bi-envelope-check" },
  { href: "/admin/restaurantes", label: "Restaurantes", icon: "bi-shop" },
  { href: "/admin/clientes", label: "Clientes", icon: "bi-people" },
  { href: "/admin/categorias", label: "Categorias", icon: "bi-tags" },
  { href: "/admin/pedidos", label: "Pedidos", icon: "bi-receipt" },
];

module.exports = { CLIENT_NAV, RESTAURANTE_NAV, ADMIN_NAV };
