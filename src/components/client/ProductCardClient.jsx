"use client";

import Link from "next/link";

/**
 * Card de produto no cardapio do restaurante (visao do cliente).
 * Props: produto, onAddToCart(produto)
 */
export default function ProductCardClient({ produto, onAddToCart }) {
  return (
    <div className="card-88food p-3 h-100 d-flex flex-column">
      <Link href={`/cliente/produtos/${produto.id}`} className="text-reset text-decoration-none">
        <h3 className="h6 fw-bold mb-1">{produto.nome}</h3>
        <p className="text-secondary small mb-2">{produto.descricao || "Sem descrição."}</p>
      </Link>
      <div className="mt-auto d-flex justify-content-between align-items-center">
        <span className="fw-bold" style={{ color: "var(--food-orange)" }}>
          R$ {produto.preco.toFixed(2)}
        </span>
        <button
          type="button"
          className="btn btn-88food-primary btn-sm"
          disabled={!produto.disponivel}
          onClick={() => onAddToCart(produto)}
        >
          <i className="bi bi-plus-lg me-1" />
          {produto.disponivel ? "Adicionar" : "Indisponível"}
        </button>
      </div>
    </div>
  );
}
