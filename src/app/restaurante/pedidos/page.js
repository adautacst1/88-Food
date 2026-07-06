"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import FilterChips from "@/components/common/FilterChips";
import OrderPreviewCard from "@/components/restaurant/OrderPreviewCard";
import { RESTAURANTE_NAV } from "@/lib/navItems";
import pedidoService from "@/services/pedidoService";

const STATUS_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "RECEBIDO", label: "Recebido" },
  { value: "EM_PREPARO", label: "Em preparo" },
  { value: "EM_ROTA", label: "Em rota" },
  { value: "ENTREGUE", label: "Entregue" },
  { value: "CANCELADO", label: "Cancelado" },
];

function StoreOrdersContent() {
  const [pedidos, setPedidos] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    pedidoService
      .list({ status: status || undefined, limit: 100 })
      .then((res) => setPedidos(res.items))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Pedidos recebidos" subtitle="Acompanhe e atualize os pedidos da sua loja" />
      <div className="container">
        <div className="mb-3">
          <FilterChips options={STATUS_OPTIONS} activeValue={status} onSelect={setStatus} />
        </div>

        {loading && <LoadingState />}
        {!loading && pedidos.length === 0 && <EmptyState title="Nenhum pedido encontrado" />}
        {!loading && pedidos.map((p) => <OrderPreviewCard key={p.id} pedido={p} />)}
      </div>
      <BottomNavigation items={RESTAURANTE_NAV} />
    </div>
  );
}

export default function StoreOrdersPage() {
  return (
    <ProtectedRoute roles={["RESTAURANTE"]}>
      <StoreOrdersContent />
    </ProtectedRoute>
  );
}
