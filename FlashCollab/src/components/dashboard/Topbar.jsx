import { useState } from 'react';
import NotifPanel from './NotifPanel.jsx';

export default function Topbar({ user, profileName, title }) {
  const [showNotif, setShowNotif] = useState(false);

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="topbar-title">{title}</div>
      </div>
      <div className="topbar-right">
        <div className="search-bar">
          <span>🔍</span>
          <input placeholder="Search hackathons, people..." />
        </div>
        <div style={{ position: 'relative' }}>
          <button className="notif-btn" onClick={() => setShowNotif((v) => !v)}>
            🔔
            <div className="notif-dot" />
          </button>
          {showNotif && <NotifPanel />}
        </div>
        <div className="user-avatar" style={{ width: 38, height: 38, fontSize: '1rem' }}>
          {profileName[0]}
        </div>
      </div>
    </div>
  );
}
