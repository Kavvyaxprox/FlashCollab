import { useState } from 'react';
import LandingNav      from './LandingNav.jsx';
import HeroSection     from './HeroSection.jsx';
import StatsBar        from './StatsBar.jsx';
import FeaturesSection from './FeaturesSection.jsx';
import QuoteBand       from './QuoteBand.jsx';
import CtaSection      from './CtaSection.jsx';
import LandingFooter   from './LandingFooter.jsx';
import AuthModal       from '../AuthModal.jsx';

export default function LandingPage({ onGetStarted, onAuth }) {
  const [showModal, setShowModal] = useState(false);

  const openModal  = ()    => setShowModal(true);
  const closeModal = ()    => setShowModal(false);
  const handleAuth = (d)   => { closeModal(); onAuth(d); };

  return (
    <div className="landing" onClick={openModal}>
      <div className="land-top-bar" />
      <div className="land-vline" />
      <div className="blob blob1" />
      <div className="blob blob2" />
      <div className="blob blob3" />
      <div className="dot-grid" />

      <LandingNav onLoginClick={openModal} />
      <HeroSection onGetStarted={onGetStarted} onExplore={openModal} />
      <StatsBar />
      <FeaturesSection />
      <QuoteBand />
      <CtaSection onGetStarted={onGetStarted} onLogin={openModal} />
      <LandingFooter />

      {showModal && <AuthModal onClose={closeModal} onAuth={handleAuth} />}
    </div>
  );
}
