"use client";

import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import { CLIENT_NAV } from "@/lib/navItems";
import { useAuth } from "@/hooks/useAuth";

function PerfilContent() {
  const { user, logout } = useAuth();

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Meu perfil" showLogout={false} />
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="card-88food p-4 text-center mb-3">
          <div
            className="rounded-circle bg-light d-flex align-items-center justify-content-center mx-auto mb-3"
            style={{ width: 72, height: 72, fontSize: "2rem" }}
          >
            <i className="bi bi-person" />
          </div>
          <h2 className="h5 fw-bold mb-1">{user?.nome}</h2>
          <p className="text-secondary small mb-0">{user?.email}</p>
        </div>

        <div className="card-88food p-3 mb-3">
          <div className="d-flex justify-content-between py-2 border-bottom">
            <span className="text-secondary">Perfil</span>
            <span className="fw-semibold">Cliente</span>
          </div>
          <div className="d-flex justify-content-between py-2">
            <span className="text-secondary">Status da conta</span>
            <span className="fw-semibold">{user?.status}</span>
          </div>
        </div>

        <button className="btn btn-outline-danger rounded-pill w-100" onClick={logout}>
          <i className="bi bi-box-arrow-right me-1" /> Sair da conta
        </button>
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function PerfilPage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <PerfilContent />
    </ProtectedRoute>
  );
}
