export default function Sidebar({ user, profileName, activeTab, onTabChange }) {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Dashboard' },
    { id: 'hackathons', icon: '⚡', label: 'Hackathons', badge: 3 },
    { id: 'groups', icon: '💬', label: 'Groups', badge: 8 },
    { id: 'profile', icon: '👤', label: 'Profile' },
    { id: 'recruiter', icon: '🏢', label: user?.role === 'recruiter' ? 'Recruiter Hub' : 'Applications' },
    { id: 'badges', icon: '🏅', label: 'Badges' },
    { id: 'map', icon: '📍', label: 'Nearby Events' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo">Flash<span className="logo-green">Collab</span></div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-label">Main</div>
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
        </div>

        <div className="nav-section" style={{ marginTop: 16 }}>
          <div className="nav-section-label">Settings</div>
          <div className="nav-item">⚙️ <span>Preferences</span></div>
          <div className="nav-item">🚪 <span>Leave Group</span></div>
          <div className="nav-item" style={{ color: 'var(--hot)' }}>↩️ <span>Log Out</span></div>
        </div>
      </nav>

      <div className="sidebar-user">
        <div className="user-avatar">{profileName[0]}</div>
        <div>
          <div className="user-name">{profileName}</div>
          <div className="user-role">{user?.role === 'recruiter' ? 'Recruiter' : 'Participant'}</div>
        </div>
      </div>
    </aside>
  );
}
