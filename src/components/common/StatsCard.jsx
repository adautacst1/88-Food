/**
 * Card de indicador/KPI padronizado para dashboards.
 * Props: label, value, description, icon, accent
 */
export default function StatsCard({ label, value, description, icon, accent = "#ff6b35" }) {
  return (
    <div className="stats-card">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <div className="stats-label">{label}</div>
          <div className="stats-value">{value}</div>
          {description && <div className="text-secondary small mt-1">{description}</div>}
        </div>
        {icon && (
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 42, height: 42, backgroundColor: `${accent}20`, color: accent }}
          >
            <i className={`bi ${icon}`} />
          </div>
        )}
      </div>
    </div>
  );
}
