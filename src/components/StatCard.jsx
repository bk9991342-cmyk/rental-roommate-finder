function StatCard({
  icon,
  title,
  value,
  subtitle,
  trend,
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-icon">
          {icon}
        </div>

        {trend && (
          <span
            className={`stat-trend ${
              trend.type || ""
            }`}
          >
            {trend.value}
          </span>
        )}
      </div>

      <h3>{title}</h3>

      <strong>{value}</strong>

      {subtitle && (
        <p className="stat-subtitle">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default StatCard;