"use client";

/**
 * Card com detalhes completos de um produto + selecao de quantidade.
 * Props: produto, quantidade, onQuantidadeChange, onAddToCart
 */
export default function ProductDetailsCard({ produto, quantidade, onQuantidadeChange, onAddToCart }) {
  return (
    <div className="card-88food p-4">
      <h2 className="h4 fw-bold mb-2">{produto.nome}</h2>
      <p className="text-secondary mb-3">{produto.descricao || "Sem descrição disponível."}</p>
      <p className="fs-4 fw-bold mb-3" style={{ color: "var(--food-orange)" }}>
        R$ {produto.preco.toFixed(2)}
      </p>

      <div className="d-flex align-items-center gap-3 mb-4">
        <span className="fw-semibold">Quantidade</span>
        <div className="btn-group">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => onQuantidadeChange(Math.max(1, quantidade - 1))}
          >
            -
          </button>
          <span className="btn btn-outline-secondary disabled">{quantidade}</span>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => onQuantidadeChange(quantidade + 1)}
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-88food-primary w-100"
        disabled={!produto.disponivel}
        onClick={onAddToCart}
      >
        <i className="bi bi-cart-plus me-1" />
        {produto.disponivel ? "Adicionar ao carrinho" : "Produto indisponível"}
      </button>
    </div>
  );
}
