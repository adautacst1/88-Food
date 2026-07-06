import Link from "next/link";
import StatusBadge from "@/components/common/StatusBadge";

/**
 * Card de pedido exibido em "Meus Pedidos".
 * Props: pedido
 */
export default function OrderCard({ pedido }) {
  return (
    <Link href={`/cliente/pedidos/${pedido.id}`} className="text-decoration-none text-reset">
      <div className="card-88food p-3 mb-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h3 className="h6 fw-bold mb-1">Pedido #{pedido.id}</h3>
            <p className="text-secondary small mb-0">
              {pedido.restaurante?.nome || "Restaurante"}
            </p>
          </div>
          <StatusBadge status={pedido.status} />
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-secondary small">{pedido.itens?.length || 0} item(ns)</span>
          <span className="fw-bold" style={{ color: "var(--food-orange)" }}>
            R$ {pedido.valorTotal.toFixed(2)}
          </span>
        </div>
      </div>
    </Link>
  );
}
