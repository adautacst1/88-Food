/**
 * Grafico simples de barras (sem dependencia externa) para vendas por dia.
 * Props: labels: string[], series: number[]
 */
export default function SalesChart({ labels = [], series = [] }) {
  const max = Math.max(1, ...series);

  return (
    <div className="card-88food p-3 h-100">
      <h3 className="h6 fw-bold mb-3">Faturamento por dia</h3>
      <div className="d-flex align-items-end gap-2" style={{ height: 160 }}>
        {series.map((value, idx) => (
          <div key={idx} className="d-flex flex-column align-items-center flex-fill">
            <div
              style={{
                width: "100%",
                maxWidth: 32,
                height: `${(value / max) * 120 + 4}px`,
                backgroundColor: "var(--food-orange)",
                borderRadius: 6,
              }}
              title={`R$ ${value.toFixed(2)}`}
            />
            <span className="small text-secondary mt-1">{labels[idx]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
