/**
 * Barra de ranking de pratos mais vendidos.
 * Props: nome, quantidade, percentual
 */
export default function TopDishBar({ nome, quantidade, percentual }) {
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between small mb-1">
        <span className="fw-semibold">{nome}</span>
        <span className="text-secondary">{quantidade} vendidos</span>
      </div>
      <div className="progress" style={{ height: 8, borderRadius: 999 }}>
        <div
          className="progress-bar"
          role="progressbar"
          style={{ width: `${percentual}%`, backgroundColor: "var(--food-orange)" }}
        />
      </div>
    </div>
  );
}
