"use client";

/**
 * Item exibido na tela de carrinho.
 * Props: item { produtoId, nome, preco, quantidade }, onIncrement, onDecrement, onRemove
 */
export default function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <div className="d-flex justify-content-between align-items-center border-bottom py-3">
      <div>
        <h3 className="h6 fw-bold mb-1">{item.nome}</h3>
        <p className="text-secondary small mb-0">R$ {item.preco.toFixed(2)} un.</p>
      </div>
      <div className="d-flex align-items-center gap-3">
        <div className="btn-group">
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onDecrement}>
            -
          </button>
          <span className="btn btn-sm btn-outline-secondary disabled">{item.quantidade}</span>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onIncrement}>
            +
          </button>
        </div>
        <span className="fw-bold" style={{ minWidth: 80, textAlign: "right" }}>
          R$ {(item.preco * item.quantidade).toFixed(2)}
        </span>
        <button type="button" className="btn btn-sm text-danger" onClick={onRemove}>
          <i className="bi bi-trash" />
        </button>
      </div>
    </div>
  );
}
