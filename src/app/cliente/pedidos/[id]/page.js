"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import StatusBadge from "@/components/common/StatusBadge";
import { CLIENT_NAV } from "@/lib/navItems";
import pedidoService from "@/services/pedidoService";

function PedidoDetalheContent() {
  const { id } = useParams();
  const router = useRouter();
  const [pedido, setPedido] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pedidoService
      .getById(id)
      .then(setPedido)
      .catch(() => setPedido(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingState />;
  if (!pedido) return <EmptyState title="Pedido não encontrado" />;

  return (
    <div className="pb-bottom-nav">
      <AppHeader title={`Pedido #${pedido.id}`} subtitle={pedido.restaurante?.nome} />
      <div className="container" style={{ maxWidth: 560 }}>
        <button className="btn btn-sm btn-outline-secondary rounded-pill mb-3" onClick={() => router.back()}>
          <i className="bi bi-arrow-left me-1" /> Voltar
        </button>

        <div className="card-88food p-3 mb-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="fw-semibold">Status</span>
            <StatusBadge status={pedido.status} />
          </div>

          {pedido.itens.map((item) => (
            <div key={item.id} className="d-flex justify-content-between border-bottom py-2">
              <span>
                {item.quantidade}x {item.produto?.nome}
              </span>
              <span>R$ {item.subtotal.toFixed(2)}</span>
            </div>
          ))}

          <div className="d-flex justify-content-between pt-3 fw-bold">
            <span>Total</span>
            <span style={{ color: "var(--food-orange)" }}>R$ {pedido.valorTotal.toFixed(2)}</span>
          </div>

          {pedido.observacao && (
            <p className="text-secondary small mt-3 mb-0">Observação: {pedido.observacao}</p>
          )}
        </div>
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function PedidoDetalhePage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <PedidoDetalheContent />
    </ProtectedRoute>
  );
}
