import { FEATURES } from '../../data/features.js';

export default function FeaturesSection() {
  return (
    <div className="features-section">
      <div className="features-header">
        <div className="section-eyebrow">Platform Features</div>
        <div className="features-title">Everything you need to <em>win</em></div>
        <p className="features-subtitle">
          Built for students and teams who want to find, join, and excel at
          hackathons — with zero friction.
        </p>
      </div>

      <div className="features">
        {FEATURES.map((f, i) => (
          <div
            key={f.title}
            className={`feat-card feat-card-${f.accent}`}
            style={{ animationDelay: `${0.08 * i}s` }}
          >
            <div className="feat-num">{f.n}</div>
            <span className="feat-icon">{f.icon}</span>
            <div className="feat-title">{f.title}</div>
            <p className="feat-desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
