"use client";

/**
 * Botao de acao principal padronizado.
 * Props: children, onClick, type, variant ('solid' | 'outline'), disabled, loading, icon
 */
export default function PrimaryButton({
  children,
  onClick,
  type = "button",
  variant = "solid",
  disabled = false,
  loading = false,
  icon,
  className = "",
}) {
  const base = variant === "outline" ? "btn-88food-outline" : "btn-88food-primary";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`btn ${base} ${className}`}
    >
      {loading ? (
        <span className="spinner-border spinner-border-sm me-2" role="status" />
      ) : (
        icon && <i className={`bi ${icon} me-1`} />
      )}
      {children}
    </button>
  );
}
