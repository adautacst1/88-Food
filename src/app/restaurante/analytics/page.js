"use client";

import { useEffect, useMemo, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import StatsCard from "@/components/common/StatsCard";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import SalesChart from "@/components/restaurant/SalesChart";
import TopDishBar from "@/components/restaurant/TopDishBar";
import { RESTAURANTE_NAV } from "@/lib/navItems";
import { useAuth } from "@/hooks/useAuth";
import produtoService from "@/services/produtoService";
import pedidoService from "@/services/pedidoService";

function StoreAnalyticsContent() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [totalProdutos, setTotalProdutos] = useState(0);
  const [pedidos, setPedidos] = useState([]);

  const restauranteId = user?.restaurante?.id;

  useEffect(() => {
    if (!restauranteId) return;
    Promise.all([
      produtoService.list({ restauranteId, limit: 1 }),
      pedidoService.list({ limit: 200 }),
    ])
      .then(([produtosRes, pedidosRes]) => {
        setTotalProdutos(produtosRes.total);
        setPedidos(pedidosRes.items);
      })
      .finally(() => setLoading(false));
  }, [restauranteId]);

  const faturamentoTotal = pedidos.reduce((acc, p) => acc + p.valorTotal, 0);

  const pedidosPorStatus = useMemo(() => {
    const contagem = {};
    pedidos.forEach((p) => {
      contagem[p.status] = (contagem[p.status] || 0) + 1;
    });
    return contagem;
  }, [pedidos]);

  const vendasPorDia = useMemo(() => {
    const mapa = {};
    pedidos.forEach((p) => {
      const dia = new Date(p.createdAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      mapa[dia] = (mapa[dia] || 0) + p.valorTotal;
    });
    const entradas = Object.entries(mapa).slice(-7);
    return { labels: entradas.map(([d]) => d), series: entradas.map(([, v]) => v) };
  }, [pedidos]);

  const topPratos = useMemo(() => {
    const mapa = {};
    pedidos.forEach((pedido) => {
      pedido.itens?.forEach((item) => {
        const nome = item.produto?.nome || `Produto ${item.produtoId}`;
        mapa[nome] = (mapa[nome] || 0) + item.quantidade;
      });
    });
    const lista = Object.entries(mapa).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const max = lista[0]?.[1] || 1;
    return lista.map(([nome, quantidade]) => ({
      nome,
      quantidade,
      percentual: Math.round((quantidade / max) * 100),
    }));
  }, [pedidos]);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Análises da loja" subtitle="Indicadores simples de desempenho" />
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
                <StatsCard label="Pedidos recebidos" value={pedidos.length} icon="bi-receipt" />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard label="Faturamento total" value={`R$ ${faturamentoTotal.toFixed(2)}`} icon="bi-cash-coin" />
              </div>
              <div className="col-6 col-md-3">
                <StatsCard label="Entregues" value={pedidosPorStatus.ENTREGUE || 0} icon="bi-check2-circle" />
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-7">
                {vendasPorDia.labels.length > 0 ? (
                  <SalesChart labels={vendasPorDia.labels} series={vendasPorDia.series} />
                ) : (
                  <EmptyState title="Ainda não há vendas suficientes para o gráfico" />
                )}
              </div>
              <div className="col-12 col-md-5">
                <div className="card-88food p-3 h-100">
                  <h3 className="h6 fw-bold mb-3">Produtos mais vendidos</h3>
                  {topPratos.length === 0 && <EmptyState title="Nenhuma venda registrada" />}
                  {topPratos.map((p) => (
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
      <BottomNavigation items={RESTAURANTE_NAV} />
    </div>
  );
}

export default function StoreAnalyticsPage() {
  return (
    <ProtectedRoute roles={["RESTAURANTE"]}>
      <StoreAnalyticsContent />
    </ProtectedRoute>
  );
}
