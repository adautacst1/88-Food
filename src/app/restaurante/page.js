"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import StatsCard from "@/components/common/StatsCard";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import OrderPreviewCard from "@/components/restaurant/OrderPreviewCard";
import { RESTAURANTE_NAV } from "@/lib/navItems";
import { useAuth } from "@/hooks/useAuth";
import produtoService from "@/services/produtoService";
import pedidoService from "@/services/pedidoService";

function StoreDashboardContent() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [totalProdutos, setTotalProdutos] = useState(0);
  const [pedidos, setPedidos] = useState([]);

  const restauranteId = user?.restaurante?.id;

  useEffect(() => {
    if (!restauranteId) return;
    setLoading(true);
    Promise.all([
      produtoService.list({ restauranteId, limit: 1 }),
      pedidoService.list({ limit: 100 }),
    ])
      .then(([produtosRes, pedidosRes]) => {
        setTotalProdutos(produtosRes.total);
        setPedidos(pedidosRes.items);
      })
      .finally(() => setLoading(false));
  }, [restauranteId]);

  const faturamento = pedidos.reduce((acc, p) => acc + p.valorTotal, 0);
  const recentes = pedidos.slice(0, 5);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title={user?.restaurante?.nome || "Minha loja"} subtitle="Painel do restaurante" />
      <div className="container">
        {loading ? (
          <LoadingState />
        ) : (
          <>
            <div className="row g-3 mb-4">
              <div className="col-6 col-md-3">
                <StatsCard label="Produtos" value={totalProdutos} icon="bi-basket" />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard label="Pedidos" value={pedidos.length} icon="bi-receipt" />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard label="Faturamento" value={`R$ ${faturamento.toFixed(2)}`} icon="bi-cash-coin" />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard
                  label="Em preparo"
                  value={pedidos.filter((p) => p.status === "EM_PREPARO").length}
                  icon="bi-fire"
                />
              </div>
            </div>

            <div className="d-flex gap-2 flex-wrap mb-4">
              <Link href="/restaurante/produtos/novo" className="btn btn-88food-primary">
                <i className="bi bi-plus-lg me-1" /> Novo produto
              </Link>
              <Link href="/restaurante/pedidos" className="btn btn-88food-outline">
                Ver pedidos
              </Link>
              <Link href="/restaurante/analytics" className="btn btn-88food-outline">
                Ver análises
              </Link>
            </div>

            <h2 className="section-title h5 mb-3">Pedidos recentes</h2>
            {recentes.length === 0 && <EmptyState title="Nenhum pedido recebido ainda" />}
            {recentes.map((p) => (
              <OrderPreviewCard key={p.id} pedido={p} />
            ))}
          </>
        )}
      </div>
      <BottomNavigation items={RESTAURANTE_NAV} />
    </div>
  );
}

export default function StoreDashboardPage() {
  return (
    <ProtectedRoute roles={["RESTAURANTE"]}>
      <StoreDashboardContent />
    </ProtectedRoute>
  );
}
