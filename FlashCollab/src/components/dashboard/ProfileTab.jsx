import { useState } from 'react';

export default function ProfileTab({ user, profileName, onNameChange }) {
  const [form, setForm] = useState({
    name:     profileName,
    email:    user?.email    || 'PrajapatiKavvya@email.com',
    phone:    user?.phone    || '+91 8178029172',
    password: '123456789',
    location: 'Ghaziabad, UP',
    skills:   'React, Python, ML',
    github:   'github.com/KavvyaPrajapati',
  });

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = () => {
    onNameChange(form.name.trim() || profileName);
  };

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.04)',
    border: '1px solid var(--border)', borderRadius: 8,
    padding: '9px 12px', color: 'var(--text)',
    fontFamily: "'DM Sans',sans-serif", fontSize: '0.9rem',
    outline: 'none', transition: 'border-color 0.2s',
  };

  const fields = [
    { label: 'Full Name', key: 'name' },
    { label: 'Email',     key: 'email' },
    { label: 'Phone',     key: 'phone' },
    { label: 'Password',  key: 'password', type: 'password' },
    { label: 'Location',  key: 'location' },
    { label: 'Skills',    key: 'skills' },
    { label: 'GitHub',    key: 'github' },
  ];

  return (
    <div className="profile-section">
      <div className="profile-header">
        <div className="profile-pic-wrap">
          <div className="profile-pic">👤</div>
          <div className="profile-online" />
        </div>
        <div>
          <div className="profile-name">{form.name || profileName}</div>
          <div className="profile-role-tag">
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#a78bfa', display: 'inline-block' }} />
            {user?.role === 'recruiter' ? '🏢 Recruiter' : '🎓 Participant'}
          </div>
          <div style={{ marginTop: 8, color: 'var(--muted)', fontSize: '0.85rem' }}>
            Member since Jan 2025 · 1 hackathon attended
          </div>
        </div>
      </div>

      <div className="profile-grid">
        {fields.map(({ label, key, type }) => (
          <div className="profile-field" key={key}>
            <label>{label}</label>
            <input
              style={inputStyle}
              type={type || 'text'}
              value={form[key]}
              onChange={update(key)}
              onFocus={(e) => (e.target.style.borderColor = 'var(--violet)')}
              onBlur={(e)  => (e.target.style.borderColor = 'var(--border)')}
            />
          </div>
        ))}
        {/* Role is read-only */}
        <div className="profile-field">
          <label>Role</label>
          <div className="val">{user?.role === 'recruiter' ? 'Recruiter' : 'Participant'}</div>
        </div>
      </div>

      <button
        onClick={handleSave}
        style={{
          marginTop: 20, padding: '11px 24px',
          background: 'linear-gradient(135deg,var(--violet),var(--hot))',
          color: 'white', border: 'none', borderRadius: 10,
          fontFamily: "'Space Grotesk',sans-serif",
          fontWeight: 700, fontSize: '0.95rem', cursor: 'none',
          boxShadow: '0 8px 24px rgba(124,58,237,0.35)',
        }}
      >
        Save Changes
      </button>
    </div>
  );
}
