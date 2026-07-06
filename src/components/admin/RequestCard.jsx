"use client";

import { useState } from "react";
import PrimaryButton from "@/components/common/PrimaryButton";
import StatusBadge from "@/components/common/StatusBadge";

/**
 * Card de solicitacao de cadastro de restaurante.
 * Mostra botoes de Aprovar/Rejeitar apenas quando o restaurante ainda esta
 * PENDENTE. Para APROVADO/REJEITADO/BLOQUEADO, mostra apenas o status atual
 * (e o motivo de rejeicao, se houver).
 * Props: restaurante, onApprove(id), onReject(id, motivo)
 */
export default function RequestCard({ restaurante, onApprove, onReject }) {
  const [motivo, setMotivo] = useState("");
  const [mostrarRejeicao, setMostrarRejeicao] = useState(false);
  const [loading, setLoading] = useState(false);

  const status = String(restaurante?.status || "").trim().toUpperCase();
  const jaFoiAnalisado = status === "APROVADO" || status === "REJEITADO" || status === "BLOQUEADO";

  async function handleApprove() {
    setLoading(true);
    try {
      await onApprove(restaurante.id);
    } finally {
      setLoading(false);
    }
  }

  async function handleReject() {
    setLoading(true);
    try {
      await onReject(restaurante.id, motivo);
      setMostrarRejeicao(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card-88food p-3 mb-3">
      <div className="d-flex justify-content-between align-items-start mb-2">
        <div>
          <h3 className="h6 fw-bold mb-1">{restaurante.nome}</h3>
          <p className="text-secondary small mb-0">{restaurante.descricao || "Sem descrição."}</p>
          <p className="text-secondary small mb-0">
            <i className="bi bi-geo-alt me-1" />
            {restaurante.endereco || "Endereço não informado"}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      {jaFoiAnalisado ? (
        restaurante.motivoRejeicao && (
          <p className="text-secondary small mb-0 mt-2">
            <strong>Motivo da rejeição:</strong> {restaurante.motivoRejeicao}
          </p>
        )
      ) : !mostrarRejeicao ? (
        <div className="d-flex gap-2 mt-2">
          <PrimaryButton onClick={handleApprove} loading={loading} icon="bi-check2">
            Aprovar
          </PrimaryButton>
          <PrimaryButton variant="outline" onClick={() => setMostrarRejeicao(true)} disabled={loading} icon="bi-x-lg">
            Rejeitar
          </PrimaryButton>
        </div>
      ) : (
        <div className="mt-2">
          <textarea
            className="form-control rounded-3 mb-2"
            rows={2}
            placeholder="Motivo da rejeição (opcional)"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          />
          <div className="d-flex gap-2">
            <PrimaryButton onClick={handleReject} loading={loading}>
              Confirmar rejeição
            </PrimaryButton>
            <button className="btn btn-outline-secondary rounded-pill" onClick={() => setMostrarRejeicao(false)}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
