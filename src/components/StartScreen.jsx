import { PROFILES } from '../lib/creditEngine';

export default function StartScreen({ onSelect }) {
  return (
    <div className="start-screen">
      <div className="start-hero">
        <span className="eyebrow">Demo mode</span>
        <h1>Choose a borrower to simulate</h1>
        <p className="start-sub">
          Setu Credit runs identity, income, and repayment checks the moment you apply.
          Pick a profile below to walk through the exact decisioning flow a real applicant
          would see — same checks, same policy engine, sample data.
        </p>
      </div>

      <div className="profile-grid">
        <span className="profile-grid-label">Sample applicants</span>
        <div className="profile-list">
          {PROFILES.map((p) => (
            <button key={p.id} className="profile-card" onClick={() => onSelect(p)}>
              <div className="profile-card-top">
                <span className="profile-name">{p.kyc.name}</span>
                <span className="profile-score">
                  {p.bureauScore ? p.bureauScore : 'No bureau file'}
                </span>
              </div>
              <span className="profile-tagline">{p.tagline}</span>
              <div className="profile-card-bottom">
                <span>₹{p.requestedAmount.toLocaleString('en-IN')} requested</span>
                <span className="profile-arrow">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
