import { HACKATHONS, GROUPS, BADGES } from '../../data/features.js';
import MapWidget from './MapWidget.jsx';

const STATS = [
  { label: 'Active Hackathons', val: '12', change: '↑ 3 new',    dir: 'up' },
  { label: 'Team Members',      val: '6',  change: '↑ 1 joined', dir: 'up' },
  { label: 'Applications',      val: '4',  change: '2 pending',  dir: 'up' },
  { label: 'Badges Earned',     val: '3',  change: '↑ 1 new',    dir: 'up' },
];

export default function HomeTab() {
  return (
    <>
      {/* Stat cards */}
      <div className="dash-grid">
        {STATS.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-card-label">{s.label}</div>
            <div className="stat-card-value">{s.val}</div>
            <div className={`stat-card-change ${s.dir}`}>{s.change}</div>
          </div>
        ))}
      </div>

      {/* Hackathons + Groups */}
      <div className="two-col">
        <div>
          <div className="section-header">
            <div className="section-heading">🔥 Live Hackathons</div>
            <button className="see-all">See all →</button>
          </div>
          {HACKATHONS.map((h) => (
            <div className="hack-card" key={h.name}>
              <div className="hack-icon" style={{ background: h.bg, color: h.color }}>{h.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="hack-name">{h.name}</div>
                <div className="hack-meta">
                  <span>📅 {h.date}</span>
                  <span>🏆 {h.prize}</span>
                  <span>📍 {h.loc}</span>
                </div>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:6, alignItems:'flex-end' }}>
                <span className={`hack-tag tag-${h.tag}`}>{h.tag.toUpperCase()}</span>
                {h.tag !== 'closed' && <button className="hack-join">Join →</button>}
              </div>
            </div>
          ))}
        </div>

        <div className="groups-panel">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-heading">💬 Open Groups</div>
            <button className="see-all">+ New</button>
          </div>
          {GROUPS.map((g) => (
            <div className="group-item" key={g.name}>
              <div className="group-ava" style={{ background: g.bg }}>{g.emoji}</div>
              <div>
                <div className="group-name">{g.name}</div>
                <div className="group-members">{g.members}</div>
              </div>
              {g.unread && <div className="group-unread">{g.unread}</div>}
            </div>
          ))}
          <button style={{
            width:'100%', marginTop:14, padding:'9px',
            background:'rgba(255,255,255,0.04)',
            border:'1px dashed var(--border)',
            color:'var(--muted)', borderRadius:10,
            cursor:'none', fontSize:'0.875rem',
          }}>
            + Join a Group
          </button>
        </div>
      </div>

      {/* Badges */}
      <div className="section-header">
        <div className="section-heading">🏅 Your Badges</div>
      </div>
      <div className="badge-row">
        {BADGES.map((b) => (
          <div className="badge-card" key={b.name}>
            <div className="badge-icon" style={{ background: b.bg, color: b.color }}>{b.icon}</div>
            <div>
              <div className="badge-name">{b.name}</div>
              <div className="badge-desc">{b.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <MapWidget />
    </>
  );
}
