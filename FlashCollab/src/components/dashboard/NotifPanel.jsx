import { NOTIFICATIONS } from '../../data/features.js';

export default function NotifPanel() {
  return (
    <div className="notif-panel">
      <div className="notif-title">🔔 Notifications</div>
      {NOTIFICATIONS.map((n, i) => (
        <div className="notif-item" key={i}>
          <div className="notif-dot2" style={{ background: n.dot }} />
          <div>
            <div className="notif-text">{n.text}</div>
            <div className="notif-time">{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
