import { APPLICANTS } from '../../data/features.js';

export default function RecruiterTab({ user }) {
  return (
    <>
      <div className="welcome-banner" style={{ marginBottom: 20 }}>
        <div>
          <div className="welcome-title">
            {user?.role === 'recruiter' ? '🏢 Recruiter Dashboard' : '👤 Manage Your Team'}
          </div>
          <div className="welcome-sub">Review applications, appoint managers, and set deadlines.</div>
        </div>
      </div>

      <div className="recruiter-actions">
        <button className="action-btn primary">+ Post Hackathon</button>
        <button className="action-btn">👑 Appoint Manager</button>
        <button className="action-btn">📋 View Applicants</button>
        <button className="action-btn">⏱ Set Deadline</button>
      </div>

      <div className="section-header">
        <div className="section-heading">📥 Pending Applications</div>
        <div style={{ fontSize:'0.8rem', color:'var(--muted)' }}>Auto-delete after 3 days</div>
      </div>

      {APPLICANTS.map((a) => (
        <div className="applicant-card" key={a.name}>
          <div className="app-ava" style={{ background: a.bg, color: a.color }}>{a.name[0]}</div>
          <div>
            <div className="app-name">{a.name}</div>
            <div className="app-role">{a.role}</div>
            <div className="deadline-chip" style={{ marginTop: 4 }}>
              ⏳ Deletes in {a.days} day{a.days > 1 ? 's' : ''}
            </div>
          </div>
          <div className="app-actions">
            <button className="app-btn accept">✓ Accept</button>
            <button className="app-btn reject">✕ Reject</button>
          </div>
        </div>
      ))}
    </>
  );
}
