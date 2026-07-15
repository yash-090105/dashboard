function StatsCard({ title, value }) {
  return (
    <div className="card">
      <div className="card-top">
        <span>{title}</span>
        <span className="icon">📊</span>
      </div>

      <h2>{value}</h2>

      <p className="growth">+5% this month</p>
    </div>
  );
}

export default StatsCard;