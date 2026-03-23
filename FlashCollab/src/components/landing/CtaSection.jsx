export default function CtaSection({ onGetStarted, onLogin }) {
  return (
    <div className="cta-section">
      <div className="cta-left">
        <div className="cta-label">Start Today</div>
        <div className="cta-title">Ready to join your <em>next hackathon?</em></div>
        <p className="cta-sub">
          Thousands of students have already found their teams. Sign up free and
          discover events near you in minutes.
        </p>
      </div>
      <div className="cta-right">
        <button className="btn-primary" onClick={(e) => { e.stopPropagation(); onGetStarted(); }}>
          ⚡ Get Started Free
        </button>
        <button className="btn-secondary" onClick={(e) => { e.stopPropagation(); onLogin(); }}>
          Log In
        </button>
      </div>
    </div>
  );
}
