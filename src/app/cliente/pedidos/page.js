"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import FilterChips from "@/components/common/FilterChips";
import OrderCard from "@/components/client/OrderCard";
import { CLIENT_NAV } from "@/lib/navItems";
import pedidoService from "@/services/pedidoService";

const STATUS_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "RECEBIDO", label: "Recebido" },
  { value: "EM_PREPARO", label: "Em preparo" },
  { value: "EM_ROTA", label: "Em rota" },
  { value: "ENTREGUE", label: "Entregue" },
  { value: "CANCELADO", label: "Cancelado" },
];

function PedidosContent() {
  const [pedidos, setPedidos] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    pedidoService
      .list({ status: status || undefined, limit: 50 })
      .then((res) => setPedidos(res.items))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Meus pedidos" subtitle="Acompanhe seus pedidos" />
      <div className="container">
        <div className="mb-3">
          <FilterChips options={STATUS_OPTIONS} activeValue={status} onSelect={setStatus} />
        </div>

        {loading && <LoadingState />}
        {!loading && pedidos.length === 0 && (
          <EmptyState title="Nenhum pedido encontrado" description="Seus pedidos aparecerão aqui." />
        )}
        {!loading && pedidos.map((p) => <OrderCard key={p.id} pedido={p} />)}
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function PedidosPage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <PedidosContent />
    </ProtectedRoute>
  );
}
