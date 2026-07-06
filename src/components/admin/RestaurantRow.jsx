"use client";

import { useState } from "react";
import Link from "next/link";
import StatusBadge from "@/components/common/StatusBadge";

/**
 * Linha de restaurante na tabela administrativa, com edicao inline.
 * Props: restaurante, onSave(id, data), onBlock(id, bloquear), onDelete(id)
 */
export default function RestaurantRow({ restaurante, onSave, onBlock, onDelete }) {
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({
    nome: restaurante.nome,
    telefone: restaurante.telefone || "",
    endereco: restaurante.endereco || "",
  });
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setLoading(true);
    try {
      await onSave(restaurante.id, form);
      setEditando(false);
    } finally {
      setLoading(false);
    }
  }

  if (editando) {
    return (
      <tr>
        <td colSpan={4}>
          <div className="d-flex gap-2 flex-wrap align-items-center py-2">
            <input
              className="form-control form-control-sm rounded-3"
              style={{ maxWidth: 180 }}
              value={form.nome}
              onChange={(e) => setForm((p) => ({ ...p, nome: e.target.value }))}
            />
            <input
              className="form-control form-control-sm rounded-3"
              style={{ maxWidth: 160 }}
              value={form.telefone}
              onChange={(e) => setForm((p) => ({ ...p, telefone: e.target.value }))}
              placeholder="Telefone"
            />
            <input
              className="form-control form-control-sm rounded-3"
              style={{ maxWidth: 220 }}
              value={form.endereco}
              onChange={(e) => setForm((p) => ({ ...p, endereco: e.target.value }))}
              placeholder="Endereço"
            />
            <button className="btn btn-sm btn-88food-primary" onClick={handleSave} disabled={loading}>
              Salvar
            </button>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditando(false)}>
              Cancelar
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr>
      <td className="fw-semibold">{restaurante.nome}</td>
      <td className="text-secondary small">{restaurante.endereco || "-"}</td>
      <td>
        <StatusBadge status={restaurante.status} />
      </td>
      <td className="text-end">
        <div className="d-flex gap-2 justify-content-end">
          <Link
            href={`/admin/restaurantes/${restaurante.id}/analytics`}
            className="btn btn-sm btn-outline-primary"
            title="Ver analytics"
          >
            <i className="bi bi-graph-up" />
          </Link>
          <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditando(true)}>
            <i className="bi bi-pencil" />
          </button>
          <button
            className="btn btn-sm btn-outline-warning"
            onClick={() => onBlock(restaurante.id, restaurante.status !== "BLOQUEADO")}
          >
            <i className={`bi ${restaurante.status === "BLOQUEADO" ? "bi-unlock" : "bi-lock"}`} />
          </button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(restaurante.id)}>
            <i className="bi bi-trash" />
          </button>
        </div>
      </td>
    </tr>
  );
}
