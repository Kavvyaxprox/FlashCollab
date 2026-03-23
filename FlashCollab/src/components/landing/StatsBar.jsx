import { STATS } from '../../data/features.js';

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map(({ num, suffix, label }) => (
        <div className="stat-item" key={label}>
          <span className="stat-num">{num}<em>{suffix}</em></span>
          <span className="stat-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
