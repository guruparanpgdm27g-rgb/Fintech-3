import { PROFILES } from '../lib/creditEngine';

export default function StartScreen({ onSelect }) {
  return (
    <div className="start-screen">
      <div className="start-hero">
        <span className="eyebrow">Unsecured Retail Loan — Onboarding Prototype</span>
        <h1>A loan file, filled in by machines you already trust.</h1>
        <p className="start-sub">
          This prototype simulates how a fintech verifies identity, assesses creditworthiness,
          and disburses an unsecured personal loan — end to end — using the India Stack:
          Aadhaar e-KYC, DigiLocker, Account Aggregator bank data, and UPI disbursal.
        </p>
      </div>

      <div className="profile-grid">
        <span className="profile-grid-label">Choose a borrower profile to simulate</span>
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
