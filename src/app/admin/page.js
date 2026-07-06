"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AdminStatsGrid from "@/components/admin/AdminStatsGrid";
import RequestListItem from "@/components/admin/RequestListItem";
import { ADMIN_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";
import clienteService from "@/services/clienteService";
import pedidoService from "@/services/pedidoService";

function AdminDashboardContent() {
  const [loading, setLoading] = useState(true);
  const [pendentes, setPendentes] = useState([]);
  const [totalRestaurantes, setTotalRestaurantes] = useState(0);
  const [totalClientes, setTotalClientes] = useState(0);
  const [totalPedidos, setTotalPedidos] = useState(0);

  useEffect(() => {
    Promise.all([
      restauranteService.list({ status: "PENDENTE", limit: 10 }),
      restauranteService.list({ limit: 1 }),
      clienteService.list({ limit: 1 }),
      pedidoService.list({ limit: 1 }),
    ])
      .then(([pend, restRes, cliRes, pedRes]) => {
        setPendentes(pend.items);
        setTotalRestaurantes(restRes.total);
        setTotalClientes(cliRes.total);
        setTotalPedidos(pedRes.total);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Painel administrativo" subtitle="Visão geral da plataforma 88 Food" />
      <div className="container">
        {loading ? (
          <LoadingState />
        ) : (
          <>
            <AdminStatsGrid
              stats={[
                { label: "Solicitações pendentes", value: pendentes.length, icon: "bi-envelope-check" },
                { label: "Restaurantes", value: totalRestaurantes, icon: "bi-shop" },
                { label: "Clientes", value: totalClientes, icon: "bi-people" },
                { label: "Pedidos totais", value: totalPedidos, icon: "bi-receipt" },
              ]}
            />

            <h2 className="section-title h5 mb-3">Solicitações recentes</h2>
            {pendentes.length === 0 && <EmptyState title="Nenhuma solicitação pendente" />}
            {pendentes.map((r) => (
              <RequestListItem key={r.id} restaurante={r} />
            ))}
          </>
        )}
      </div>
      <BottomNavigation items={ADMIN_NAV} />
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
