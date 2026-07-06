"use client";

import Link from "next/link";

/**
 * Card de produto no painel do restaurante (gestao do cardapio).
 * Props: produto, onDelete(id)
 */
export default function ProductCard({ produto, onDelete }) {
  return (
    <div className="card-88food p-3 h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-start mb-2">
        <span className={`badge-status ${produto.disponivel ? "badge-aprovado" : "badge-bloqueado"}`}>
          {produto.disponivel ? "Disponível" : "Indisponível"}
        </span>
        <span className="text-secondary small">{produto.categoria?.nome}</span>
      </div>
      <h3 className="h6 fw-bold mb-1">{produto.nome}</h3>
      <p className="text-secondary small mb-2 flex-grow-1">{produto.descricao || "Sem descrição."}</p>
      <div className="d-flex justify-content-between align-items-center">
        <span className="fw-bold" style={{ color: "var(--food-orange)" }}>
          R$ {produto.preco.toFixed(2)}
        </span>
        <div className="d-flex gap-2">
          <Link href={`/restaurante/produtos/${produto.id}/editar`} className="btn btn-sm btn-outline-secondary">
            <i className="bi bi-pencil" />
          </Link>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(produto.id)}>
            <i className="bi bi-trash" />
          </button>
        </div>
      </div>
    </div>
  );
}
