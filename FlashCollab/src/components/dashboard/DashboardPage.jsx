import { useState } from 'react';
import Sidebar      from './Sidebar.jsx';
import Topbar       from './Topbar.jsx';
import HomeTab      from './HomeTab.jsx';
import ProfileTab   from './ProfileTab.jsx';
import RecruiterTab from './RecruiterTab.jsx';
import MapWidget    from './MapWidget.jsx';

const TAB_TITLES = {
  home:       'Dashboard',
  hackathons: 'Hackathons',
  groups:     'Groups',
  profile:    'Profile',
  recruiter:  'Recruiter Hub',
  badges:     'Badges',
  map:        'Nearby Events',
};

export default function DashboardPage({ user }) {
  const [activeTab,    setActiveTab]    = useState('home');
  const [profileName,  setProfileName]  = useState(user?.name || 'Kavvya Prajapati');

  const renderTab = () => {
    switch (activeTab) {
      case 'home':
      case 'hackathons':
      case 'groups':
        return (
          <>
            {activeTab === 'home' && (
              <div className="welcome-banner">
                <div>
                  <div className="welcome-title">
                    Welcome back, {profileName.split(' ')[0]} 👋
                  </div>
                  <div className="welcome-sub">
                    You have 3 new hackathons near you and 5 group invites waiting.
                  </div>
                </div>
                <button style={{
                  padding: '10px 20px',
                  background: 'linear-gradient(135deg,var(--violet),var(--hot))',
                  color: 'white', border: 'none', borderRadius: 10,
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontWeight: 700, cursor: 'none', flexShrink: 0,
                }}>
                  Explore Now →
                </button>
              </div>
            )}
            <HomeTab />
          </>
        );
      case 'profile':
      case 'badges':
        return <ProfileTab user={user} profileName={profileName} onNameChange={setProfileName} />;
      case 'recruiter':
        return <RecruiterTab user={user} />;
      case 'map':
        return <MapWidget />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div className="dashboard">
      <Sidebar user={user} profileName={profileName} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="main-content">
        <Topbar user={user} profileName={profileName} title={TAB_TITLES[activeTab]} />
        <div className="dash-body">
          {renderTab()}
        </div>
      </div>
    </div>
  );
}
