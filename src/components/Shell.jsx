import StageTracker from './StageTracker';
import { stageIndex } from '../lib/journey';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'apply', label: 'Apply', icon: ApplyIcon },
  { id: 'loans', label: 'Loans', icon: LoansIcon },
  { id: 'profile', label: 'Profile', icon: ProfileIcon },
];

export default function Shell({ stageId, activeNav = 'apply', onNavChange, children, initials = 'GS', embedded = false }) {
  const idx = stageIndex(stageId);
  const inFlow = idx >= 0;

  return (
    <div className={`app-frame ${embedded ? 'app-frame--embedded' : ''}`}>
      <div className="shell">
        <header className="shell-header">
          <div className="brand">
            <span className="brand-mark">S</span>
            <div className="brand-text">
              <span className="brand-name">Setu Credit</span>
              <span className="brand-sub">NBFC-partnered lending</span>
            </div>
          </div>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Notifications">
              <BellIcon />
            </button>
            <button className="avatar-chip" aria-label="Profile">{initials}</button>
          </div>
        </header>

        {inFlow && (
          <div className="flow-subheader">
            <button className="back-chip" onClick={() => onNavChange?.('home')} aria-label="Back">
              <BackIcon />
            </button>
            <StageTracker currentIndex={idx} />
          </div>
        )}

        <main className="shell-body">{children}</main>
      </div>

      <nav className="bottom-nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${active ? 'nav-item--active' : ''}`}
              onClick={() => onNavChange?.(item.id)}
            >
              <Icon active={active} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HomeIcon({ active }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <path d="M4 11.5L12 4l8 7.5M6 9.5V20h12V9.5" stroke={active ? 'var(--brand)' : 'currentColor'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ApplyIcon({ active }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="3.5" width="14" height="17" rx="2.2" stroke={active ? 'var(--brand)' : 'currentColor'} strokeWidth="1.9" />
      <path d="M9 8.5h6M9 12h6M9 15.5h3.5" stroke={active ? 'var(--brand)' : 'currentColor'} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function LoansIcon({ active }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="6" width="17" height="12" rx="2" stroke={active ? 'var(--brand)' : 'currentColor'} strokeWidth="1.9" />
      <path d="M3.5 10.5h17" stroke={active ? 'var(--brand)' : 'currentColor'} strokeWidth="1.9" />
      <circle cx="7.2" cy="14.3" r="0.9" fill={active ? 'var(--brand)' : 'currentColor'} />
    </svg>
  );
}

function ProfileIcon({ active }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="3.4" stroke={active ? 'var(--brand)' : 'currentColor'} strokeWidth="1.9" />
      <path d="M5 20c1.2-4 4.2-6 7-6s5.8 2 7 6" stroke={active ? 'var(--brand)' : 'currentColor'} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
