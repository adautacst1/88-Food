"use client";

import { useState } from "react";

const ITENS_PADRAO = [
  "Nome e descrição do restaurante estão completos",
  "Endereço informado é válido",
  "Telefone de contato foi informado",
];

/**
 * Painel de checklist para padronizar a decisão de aprovação/rejeição.
 * Uso puramente local (nao persistido), apenas para apoiar a analise.
 */
export default function ChecklistPanel() {
  const [marcados, setMarcados] = useState({});

  function toggle(idx) {
    setMarcados((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  return (
    <div className="card-88food p-3 mb-4">
      <h3 className="h6 fw-bold mb-3">Checklist de análise</h3>
      {ITENS_PADRAO.map((item, idx) => (
        <div className="form-check mb-2" key={idx}>
          <input
            type="checkbox"
            className="form-check-input"
            id={`checklist-${idx}`}
            checked={!!marcados[idx]}
            onChange={() => toggle(idx)}
          />
          <label className="form-check-label small" htmlFor={`checklist-${idx}`}>
            {item}
          </label>
        </div>
      ))}
    </div>
  );
}
