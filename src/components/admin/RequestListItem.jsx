import Link from "next/link";
import StatusBadge from "@/components/common/StatusBadge";

/**
 * Item condensado de solicitacao, usado no dashboard administrativo.
 * Props: restaurante
 */
export default function RequestListItem({ restaurante }) {
  return (
    <div className="d-flex justify-content-between align-items-center border-bottom py-2">
      <div>
        <span className="fw-semibold d-block">{restaurante.nome}</span>
        <span className="text-secondary small">{restaurante.endereco || "Endereço não informado"}</span>
      </div>
      <div className="d-flex align-items-center gap-2">
        <StatusBadge status={restaurante.status} />
        <Link href="/admin/solicitacoes" className="small">
          Revisar
        </Link>
      </div>
    </div>
  );
}
