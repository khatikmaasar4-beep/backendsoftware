import { TrendingUp } from "lucide-react";

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend = "Overview",
  trendVariant = "success",
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon">
          {Icon && <Icon size={20} strokeWidth={2} />}
        </div>
        {trend && (
          <span className={`stat-trend ${trendVariant}`}>
            <TrendingUp size={12} />
            {trend}
          </span>
        )}
      </div>

      <h3>{title}</h3>
      <h2>{value}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default StatCard;