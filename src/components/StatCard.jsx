
export default function StatCard({
  title,
  value,
  icon: Icon,
  color,
  description
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <Icon size={19} color={color}/>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-description">
        <span style={{color}}>●</span> {description}
      </div>
    </div>
  );
}
