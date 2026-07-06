import StatsCard from "@/components/common/StatsCard";

/**
 * Grade de indicadores do dashboard administrativo.
 * Props: stats = [{ label, value, icon }]
 */
export default function AdminStatsGrid({ stats }) {
  return (
    <div className="row g-3 mb-4">
      {stats.map((s) => (
        <div className="col-6 col-md-3" key={s.label}>
          <StatsCard {...s} />
        </div>
      ))}
    </div>
  );
}
