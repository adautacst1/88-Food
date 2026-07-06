/**
 * Chip de categoria simples (usado em telas de categorias/cardapio).
 * Props: nome, active, onClick
 */
export default function CategoryChip({ nome, active, onClick }) {
  return (
    <button type="button" className={`chip ${active ? "active" : ""}`} onClick={onClick}>
      {nome}
    </button>
  );
}
