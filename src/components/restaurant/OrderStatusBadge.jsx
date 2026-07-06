"use client";

import StatusBadge from "@/components/common/StatusBadge";

const PROXIMOS_STATUS = {
  RECEBIDO: ["EM_PREPARO", "CANCELADO"],
  EM_PREPARO: ["EM_ROTA", "CANCELADO"],
  EM_ROTA: ["ENTREGUE"],
  ENTREGUE: [],
  CANCELADO: [],
};

const LABELS = {
  RECEBIDO: "Recebido",
  EM_PREPARO: "Em preparo",
  EM_ROTA: "Em rota",
  ENTREGUE: "Entregue",
  CANCELADO: "Cancelar pedido",
};

/**
 * Badge de status do pedido + seletor de proximo status (quando editable).
 * Props: status, editable, onChangeStatus(novoStatus)
 */
export default function OrderStatusBadge({ status, editable = false, onChangeStatus }) {
  const opcoes = PROXIMOS_STATUS[status] || [];

  return (
    <div className="d-flex align-items-center gap-2">
      <StatusBadge status={status} />
      {editable && opcoes.length > 0 && (
        <select
          className="form-select form-select-sm w-auto rounded-pill"
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) onChangeStatus(e.target.value);
          }}
        >
          <option value="" disabled>
            Atualizar status
          </option>
          {opcoes.map((s) => (
            <option key={s} value={s}>
              {LABELS[s]}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
