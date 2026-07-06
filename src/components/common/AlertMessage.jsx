/**
 * Mensagem de sucesso/erro/aviso padronizada.
 * Props: type ('success' | 'danger' | 'warning' | 'info'), children, onClose
 */
export default function AlertMessage({ type = "info", children, onClose }) {
  if (!children) return null;
  return (
    <div className={`alert alert-${type} rounded-4 d-flex justify-content-between align-items-start`} role="alert">
      <div>{children}</div>
      {onClose && (
        <button type="button" className="btn-close" onClick={onClose} aria-label="Fechar" />
      )}
    </div>
  );
}
