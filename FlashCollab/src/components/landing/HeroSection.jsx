export default function HeroSection({ onGetStarted, onExplore }) {
  const teamAvatars = [
    { bg: '#6d5fff', label: 'A' },
    { bg: '#ff6b9d', label: 'B' },
    { bg: '#00c896', label: 'C' },
    { bg: '#ffb347', label: 'D' },
  ];

  return (
    <section className="hero" onClick={(e) => e.stopPropagation()}>

      {/* Left */}
      <div className="hero-left">
        <div className="hero-eyebrow">
          <span className="eyebrow-dot" />
          The Hackathon Collaboration Platform
        </div>

        <h1 className="hero-title">
          <span className="ht-line1">Build.</span>
          <span className="ht-line2">Hack Together.</span>
          <span className="ht-line3">Win.</span>
        </h1>

        <p className="hero-sub">
          FlashCollab connects students, builders, and recruiters to discover
          hackathons, form powerful teams, and collaborate — all in one place.
        </p>

        <div className="hero-cta">
          <button className="btn-primary" onClick={(e) => { e.stopPropagation(); onGetStarted(); }}>
            ⚡ Let's Get Started
          </button>
          <button className="btn-secondary" onClick={(e) => { e.stopPropagation(); onExplore(); }}>
            Explore Hackathons →
          </button>
        </div>

        <div className="trust-row">
          <div className="trust-item"><span className="trust-check">✓</span> Free to join</div>
          <div className="trust-item"><span className="trust-check">✓</span> No experience needed</div>
          <div className="trust-item"><span className="trust-check">✓</span> Verified events only</div>
        </div>
      </div>

      {/* Right */}
      <div className="hero-right">

        {/* Gold badge chip */}
        <div className="hero-badge-chip">
          <span className="chip-icon">🏆</span>
          <div>
            <div className="chip-label">Top Event</div>
            <div className="chip-sub">HackIndia 2025 · ₹5L Prize</div>
          </div>
        </div>

        {/* Floating hackathon card */}
        <div className="hero-card">
          <div className="card-header">
            <div className="card-hl-icon">⚡</div>
            <div>
              <div className="card-hl-name">HackIndia 2025</div>
              <div className="card-hl-sub">Apr 12–14 · New Delhi · ₹5L Prize</div>
            </div>
          </div>

          <span className="card-status">
            <span className="status-dot" /> Registrations Open
          </span>

          <div className="card-label">
            <span>Team Capacity</span>
            <span style={{ color: 'var(--forest)', fontWeight: 700 }}>72%</span>
          </div>
          <div className="card-bar-bg">
            <div className="card-bar-fill" />
          </div>

          <div className="card-team">
            {teamAvatars.map((a) => (
              <div key={a.label} className="team-ava" style={{ background: a.bg, color: 'white' }}>
                {a.label}
              </div>
            ))}
            <span className="team-label">+28 members joined</span>
          </div>
        </div>

        {/* Notification chip */}
        <div className="hero-notif">
          <div className="notif-circle">🔔</div>
          <div>
            <div className="notif-main">New group formed!</div>
            <div className="notif-sub">AI Builders · 24 spots available</div>
          </div>
        </div>

      </div>
    </section>
  );
}
