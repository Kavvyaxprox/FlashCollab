export default function LandingFooter() {
  return (
    <footer className="footer" onClick={(e) => e.stopPropagation()}>
      <div className="footer-logo">Flash<span>Collab</span></div>
      <div className="footer-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Contact</a>
        <a href="#">GitHub</a>
      </div>
      <div className="footer-copy">© 2025 FlashCollab. All rights reserved.</div>
    </footer>
  );
}
