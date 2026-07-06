/**
 * Estado vazio padronizado para listas, tabelas e grids.
 * Props: title, description, icon
 */
export default function EmptyState({ title = "Nada por aqui ainda", description, icon = "bi-inboxes" }) {
  return (
    <div className="empty-state-88food">
      <i className={`bi ${icon}`} style={{ fontSize: "2.5rem" }} />
      <h5 className="mt-3">{title}</h5>
      {description && <p className="mb-0">{description}</p>}
    </div>
  );
}
