import { useState } from 'react';

export default function AuthModal({ onClose, onAuth }) {
  const [form, setForm] = useState({ email: '', password: '' });

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-title">Welcome back</div>
        <div className="modal-sub">Continue your hackathon journey</div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" placeholder="you@email.com" value={form.email} onChange={update('email')} />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={update('password')} />
        </div>

        <button className="btn-full" onClick={() => onAuth({ ...form, role: 'participant', tab: 'login' })}>
          → Log In
        </button>

      </div>
    </div>
  );
}
