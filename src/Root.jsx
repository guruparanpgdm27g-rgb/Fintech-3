import { useState, useEffect } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import LoanApp from './components/LoanApp';

// Simple hash-based routing — no router dependency needed for two views.
// #/app opens the standalone, full-screen product (what the QR code should
// point to for the phone demo requirement). Anything else shows the
// marketing landing page with the same app embedded inline.
function getRouteFromHash() {
  return window.location.hash === '#/app' ? 'app' : 'landing';
}

export default function Root() {
  const [route, setRoute] = useState(getRouteFromHash());

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const launchApp = () => {
    window.location.hash = '#/app';
  };

  const backToLanding = () => {
    window.location.hash = '';
  };

  if (route === 'app') {
    return (
      <div className="standalone-app-wrap">
        <button className="standalone-back" onClick={backToLanding} aria-label="Back to landing page">
          ← Back to setucredit.app
        </button>
        <LoanApp />
      </div>
    );
  }

  return <LandingPage onLaunchApp={launchApp} />;
}
