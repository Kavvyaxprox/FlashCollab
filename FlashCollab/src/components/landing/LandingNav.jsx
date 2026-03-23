export default function LandingNav({ onLoginClick }) {
  return (
    <nav className="land-nav" onClick={(e) => e.stopPropagation()}>
      <div className="logo">
        Flash<span className="logo-green">Collab</span>
        <span className="logo-pill">BETA</span>
      </div>

      <div className="land-nav-links">
        <a href="#">Features</a>
        <a href="#">Hackathons</a>
        <a href="#">Teams</a>
        <a href="#">About</a>
      </div>

      <button className="btn-ghost" onClick={onLoginClick}>
        Log In / Sign Up
      </button>
    </nav>
  );
}
