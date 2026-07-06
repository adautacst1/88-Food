"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import FilterChips from "@/components/common/FilterChips";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import StatusBadge from "@/components/common/StatusBadge";
import { ADMIN_NAV } from "@/lib/navItems";
import pedidoService from "@/services/pedidoService";

const STATUS_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "RECEBIDO", label: "Recebido" },
  { value: "EM_PREPARO", label: "Em preparo" },
  { value: "EM_ROTA", label: "Em rota" },
  { value: "ENTREGUE", label: "Entregue" },
  { value: "CANCELADO", label: "Cancelado" },
];

function AdminPedidosContent() {
  const [status, setStatus] = useState("");
  const [pedidos, setPedidos] = useState([]);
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
      <AppHeader title="Todos os pedidos" subtitle="Visão global de pedidos da plataforma" />
      <div className="container">
        <div className="mb-4">
          <FilterChips options={STATUS_OPTIONS} activeValue={status} onSelect={setStatus} />
        </div>

        {loading && <LoadingState />}
        {!loading && pedidos.length === 0 && <EmptyState title="Nenhum pedido encontrado" />}

        {!loading && pedidos.length > 0 && (
          <div className="card-88food p-3">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr className="text-secondary small text-uppercase">
                    <th>#</th>
                    <th>Restaurante</th>
                    <th>Itens</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.restaurante?.nome}</td>
                      <td>{p.itens?.length || 0}</td>
                      <td>R$ {p.valorTotal.toFixed(2)}</td>
                      <td>
                        <StatusBadge status={p.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <BottomNavigation items={ADMIN_NAV} />
    </div>
  );
}

export default function AdminPedidosPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <AdminPedidosContent />
    </ProtectedRoute>
  );
}
