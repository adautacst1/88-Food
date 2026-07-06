"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import StatsCard from "@/components/common/StatsCard";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import SalesChart from "@/components/restaurant/SalesChart";
import TopDishBar from "@/components/restaurant/TopDishBar";
import { ADMIN_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";

function AdminRestauranteAnalyticsContent() {
  const params = useParams();
  const restauranteId = Number(params.id);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [dados, setDados] = useState(null);

  useEffect(() => {
    if (!restauranteId) return;
    setLoading(true);
    setErro("");
    restauranteService
      .getAnalytics(restauranteId)
      .then(setDados)
      .catch((err) => setErro(err.message))
      .finally(() => setLoading(false));
  }, [restauranteId]);

  return (
    <div className="pb-bottom-nav">
      <AppHeader
        title={dados ? `Analytics — ${dados.restaurante.nome}` : "Analytics do restaurante"}
        subtitle="Indicadores de desempenho (somente leitura)"
      />
      <div className="container">
        <div className="mb-3">
          <Link href="/admin/restaurantes" className="btn btn-sm btn-outline-secondary">
            <i className="bi bi-arrow-left me-1" />
            Voltar para restaurantes
          </Link>
        </div>

        <AlertMessage type="danger">{erro}</AlertMessage>

        {loading && <LoadingState />}

        {!loading && dados && (
          <>
            <div className="row g-3 mb-4">
              <div className="col-6 col-md-3">
                <StatsCard label="Produtos" value={dados.totalProdutos} icon="bi-basket" />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard label="Pedidos recebidos" value={dados.totalPedidos} icon="bi-receipt" />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard
                  label="Faturamento total"
                  value={`R$ ${dados.faturamentoTotal.toFixed(2)}`}
                  icon="bi-cash-coin"
                />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard
                  label="Entregues"
                  value={dados.pedidosPorStatus.ENTREGUE || 0}
                  icon="bi-check2-circle"
                />
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-7">
                {dados.vendasPorDia.labels.length > 0 ? (
                  <SalesChart labels={dados.vendasPorDia.labels} series={dados.vendasPorDia.series} />
                ) : (
                  <EmptyState title="Ainda não há vendas suficientes para o gráfico" />
                )}
              </div>
              <div className="col-12 col-md-5">
                <div className="card-88food p-3 h-100">
                  <h3 className="h6 fw-bold mb-3">Produtos mais vendidos</h3>
                  {dados.produtosMaisVendidos.length === 0 && (
                    <EmptyState title="Nenhuma venda registrada" />
                  )}
                  {dados.produtosMaisVendidos.map((p) => (
                    <TopDishBar key={p.nome} nome={p.nome} quantidade={p.quantidade} percentual={p.percentual} />
                  ))}
                </div>
              </div>
            </div>

            <div className="card-88food p-3">
              <h3 className="h6 fw-bold mb-3">Pedidos por status</h3>
              <div className="row g-2">
                {["RECEBIDO", "EM_PREPARO", "EM_ROTA", "ENTREGUE", "CANCELADO"].map((s) => (
                  <div className="col-6 col-md-2" key={s}>
                    <div className="text-center">
                      <div className="fw-bold fs-5">{dados.pedidosPorStatus[s] || 0}</div>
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

export default function AdminRestauranteAnalyticsPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <AdminRestauranteAnalyticsContent />
    </ProtectedRoute>
  );
}
