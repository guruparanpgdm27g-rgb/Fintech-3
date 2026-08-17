export default function HomeScreen({ onApply }) {
  // Note: the figures below (₹5,00,000 pre-approved, 10.5% starting APR) are
  // marketing-style teaser numbers shown before assessment — standard pattern
  // on real lending app home screens. They are intentionally independent of
  // the actual per-applicant numbers produced by the credit engine in
  // src/lib/creditEngine.js, which only run once a profile is selected.
  return (
    <div className="home-screen">
      <section className="eligibility-card">
        <div className="eligibility-top">
          <span className="eligibility-label">Pre-approved eligibility</span>
          <span className="live-dot">Live</span>
        </div>
        <span className="eligibility-amount">₹5,00,000</span>
        <span className="eligibility-sub">Based on your credit profile — check exact offer in 2 minutes</span>
        <button className="btn-primary btn-primary--onlight" onClick={onApply}>
          Check my eligibility
        </button>
      </section>

      <section className="quick-stats">
        <div className="quick-stat">
          <span className="quick-stat-value">10.5%</span>
          <span className="quick-stat-label">Starting APR</span>
        </div>
        <div className="quick-stat">
          <span className="quick-stat-value">2 min</span>
          <span className="quick-stat-label">Avg. decision time</span>
        </div>
        <div className="quick-stat">
          <span className="quick-stat-value">₹5L</span>
          <span className="quick-stat-label">Max loan amount</span>
        </div>
      </section>

      <section className="how-it-works">
        <span className="section-label">How it works</span>
        <div className="steps-strip">
          <StripStep n="1" label="Verify with Aadhaar & PAN" />
          <StripStep n="2" label="Link bank via Account Aggregator" />
          <StripStep n="3" label="Get instant decision" />
          <StripStep n="4" label="Money in your account" />
        </div>
      </section>

      <section className="trust-section">
        <span className="section-label">Why borrowers trust us</span>
        <div className="trust-grid">
          <TrustCard icon="shield" title="RBI-compliant" body="Digital Lending Guidelines followed end to end" />
          <TrustCard icon="lock" title="Bank-grade security" body="256-bit encryption on every data pull" />
          <TrustCard icon="doc" title="No paperwork" body="Aadhaar & DigiLocker — zero physical documents" />
          <TrustCard icon="clock" title="Instant disbursal" body="Funds via UPI, same day for approved loans" />
        </div>
      </section>

      <section className="partner-strip">
        <span className="section-label">Lending partner</span>
        <div className="partner-row">
          <span className="partner-chip">Setu NBFC Pvt. Ltd. — CIN [placeholder — insert real/fictional CIN]</span>
        </div>
        <p className="fine-print">
          Loans are disbursed by our RBI-registered NBFC lending partner. Setu Credit is a
          loan service provider (LSP) and does not itself hold or lend funds. (Demo prototype
          — Setu NBFC Pvt. Ltd. is a fictional entity for this simulation.)
        </p>
      </section>
    </div>
  );
}

function StripStep({ n, label }) {
  return (
    <div className="strip-step">
      <span className="strip-step-n">{n}</span>
      <span className="strip-step-label">{label}</span>
    </div>
  );
}

function TrustCard({ icon, title, body }) {
  return (
    <div className="trust-card">
      <div className="trust-icon">
        <TrustGlyph icon={icon} />
      </div>
      <span className="trust-title">{title}</span>
      <span className="trust-body">{body}</span>
    </div>
  );
}

function TrustGlyph({ icon }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (icon === 'shield') return <svg {...common}><path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" /></svg>;
  if (icon === 'lock') return <svg {...common}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></svg>;
  if (icon === 'doc') return <svg {...common}><path d="M7 3h7l4 4v14H7V3z" /><path d="M9 12h6M9 16h6" /></svg>;
  if (icon === 'clock') return <svg {...common}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;
  return null;
}
