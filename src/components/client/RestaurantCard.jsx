import Link from "next/link";
import StatusBadge from "@/components/common/StatusBadge";

/**
 * Card de restaurante exibido em listagens (home, /cliente/restaurantes).
 * Props: restaurante, href
 */
export default function RestaurantCard({ restaurante, href }) {
  return (
    <Link href={href || `/cliente/restaurantes/${restaurante.id}`} className="text-decoration-none text-reset">
      <div className="card-88food p-3 h-100">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center bg-light"
            style={{ width: 48, height: 48, fontSize: "1.4rem" }}
          >
            🍽️
          </div>
          {restaurante.status && restaurante.status !== "APROVADO" && (
            <StatusBadge status={restaurante.status} />
          )}
        </div>
        <h3 className="h6 fw-bold mb-1">{restaurante.nome}</h3>
        <p className="text-secondary small mb-1">{restaurante.descricao || "Sem descrição."}</p>
        <p className="text-secondary small mb-0">
          <i className="bi bi-geo-alt me-1" />
          {restaurante.endereco || "Endereço não informado"}
        </p>
      </div>
    </Link>
  );
}
