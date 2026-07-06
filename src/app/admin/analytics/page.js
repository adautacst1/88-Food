"use client";

import { useEffect, useMemo, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import AdminStatsGrid from "@/components/admin/AdminStatsGrid";
import { ADMIN_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";
import clienteService from "@/services/clienteService";
import pedidoService from "@/services/pedidoService";

function AdminAnalyticsContent() {
  const [loading, setLoading] = useState(true);
  const [totalRestaurantes, setTotalRestaurantes] = useState(0);
  const [totalClientes, setTotalClientes] = useState(0);
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    Promise.all([
      restauranteService.list({ limit: 1 }),
      clienteService.list({ limit: 1 }),
      pedidoService.list({ limit: 300 }),
    ])
      .then(([restRes, cliRes, pedRes]) => {
        setTotalRestaurantes(restRes.total);
        setTotalClientes(cliRes.total);
        setPedidos(pedRes.items);
      })
      .finally(() => setLoading(false));
  }, []);

  const faturamentoTotal = pedidos.reduce((acc, p) => acc + p.valorTotal, 0);

  const pedidosPorStatus = useMemo(() => {
    const contagem = {};
    pedidos.forEach((p) => {
      contagem[p.status] = (contagem[p.status] || 0) + 1;
    });
    return contagem;
  }, [pedidos]);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Análises da plataforma" subtitle="Indicadores gerais do 88 Food" />
      <div className="container">
        {loading ? (
          <LoadingState />
        ) : (
          <>
            <AdminStatsGrid
              stats={[
                { label: "Restaurantes", value: totalRestaurantes, icon: "bi-shop" },
                { label: "Clientes", value: totalClientes, icon: "bi-people" },
                { label: "Pedidos totais", value: pedidos.length, icon: "bi-receipt" },
                { label: "Faturamento total", value: `R$ ${faturamentoTotal.toFixed(2)}`, icon: "bi-cash-coin" },
              ]}
            />

            <div className="card-88food p-3">
              <h3 className="h6 fw-bold mb-3">Pedidos por status</h3>
              <div className="row g-2">
                {["RECEBIDO", "EM_PREPARO", "EM_ROTA", "ENTREGUE", "CANCELADO"].map((s) => (
                  <div className="col-6 col-md-2" key={s}>
                    <div className="text-center">
                      <div className="fw-bold fs-5">{pedidosPorStatus[s] || 0}</div>
                      <div className="text-secondary small">{s}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      <BottomNavigation items={ADMIN_NAV} />
    </div>
  );
}

export default function AdminAnalyticsPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <AdminAnalyticsContent />
    </ProtectedRoute>
  );
}
