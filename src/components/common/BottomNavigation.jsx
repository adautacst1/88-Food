"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ROOT_ROUTES = ["/cliente", "/restaurante", "/admin"];

function isActive(pathname, itemHref) {
  // Rotas raiz de cada perfil (ex: /cliente) so ficam ativas em match exato,
  // senao ficariam sempre marcadas em qualquer sub-rota (ex: /cliente/pedidos).
  if (ROOT_ROUTES.includes(itemHref)) {
    return pathname === itemHref;
  }
  return pathname === itemHref || pathname?.startsWith(itemHref + "/");
}

/**
 * Navegacao inferior persistente para os fluxos de cliente, restaurante e
 * administrador. Props: items = [{ href, label, icon }]
 */
export default function BottomNavigation({ items }) {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav-88food">
      <div className="container d-flex justify-content-around">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item-88food ${active ? "active" : ""}`}
            >
              <i className={`bi ${item.icon}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
