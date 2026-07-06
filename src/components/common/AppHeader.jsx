"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

/**
 * Cabecalho superior reutilizavel em todas as telas principais.
 * Props: title, subtitle, actions (node opcional renderizado a direita)
 */
export default function AppHeader({ title, subtitle, actions, showLogout = true }) {
  const { user, logout } = useAuth();

  return (
    <header className="navbar-88food px-3 px-md-4 py-3 mb-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <Link href="/" className="brand-88food fs-4 d-block">
            88 Food
          </Link>
          {title && <h1 className="h4 text-white mb-0 mt-1">{title}</h1>}
          {subtitle && <p className="text-white-50 small mb-0">{subtitle}</p>}
        </div>
        <div className="d-flex align-items-center gap-2">
          {actions}
          {user && showLogout && (
            <button
              className="btn btn-sm btn-light rounded-pill fw-semibold"
              onClick={logout}
            >
              <i className="bi bi-box-arrow-right me-1" />
              Sair
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
