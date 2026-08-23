import PhoneFrame from './PhoneFrame';

export default function LandingPage({ onLaunchApp }) {
  return (
    <div className="landing">
      <LandingNav onLaunchApp={onLaunchApp} />

      <section className="hero">
        <div className="hero-copy">
          <span className="hero-eyebrow">Academic prototype — PGDM Fintech Course</span>
          <h1 className="hero-title">
            Unsecured lending,<br />built on India's own rails.
          </h1>
          <p className="hero-sub">
            Setu Credit is a working simulation of how a fintech verifies identity,
            reads cash flow, and decides on an unsecured personal loan — end to end,
            using Aadhaar e-KYC, DigiLocker, Account Aggregator, and UPI. No paperwork,
            no black box: every decision below shows its reasoning.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onLaunchApp}>Launch the full app</button>
            <a className="btn-ghost" href="#demo">Try it right here ↓</a>
          </div>
          <div className="hero-proof-row">
            <ProofChip label="7-step" sub="verified journey" />
            <ProofChip label="5" sub="borrower scenarios" />
            <ProofChip label="0" sub="physical documents" />
          </div>
        </div>

        <div className="hero-visual">
          <PhoneFrame />
          <div className="hero-visual-glow" />
        </div>
      </section>

      <section className="logo-strip">
        <span className="logo-strip-label">Built on</span>
        <div className="logo-strip-items">
          <span className="stack-chip">Aadhaar e-KYC</span>
          <span className="stack-chip">DigiLocker</span>
          <span className="stack-chip">Account Aggregator</span>
          <span className="stack-chip">UPI</span>
          <span className="stack-chip">eSign / eNACH</span>
        </div>
      </section>

      <section className="section" id="how">
        <span className="section-eyebrow">The journey</span>
        <h2 className="section-title">Seven checks, one continuous flow</h2>
        <p className="section-body">
          Every applicant moves through the same sequence a real digital lender uses —
          each step pulls consented data from a real India Stack rail instead of asking
          for an upload.
        </p>
        <div className="journey-grid">
          <JourneyCard n="01" title="Consent" body="Purpose-specific consent for each data pull, per RBI Digital Lending Guidelines." />
          <JourneyCard n="02" title="Aadhaar e-KYC" body="OTP-based identity verification against UIDAI's e-KYC service." />
          <JourneyCard n="03" title="DigiLocker" body="PAN and address proof fetched directly from the issuing source." />
          <JourneyCard n="04" title="Bank & AA" body="Penny-drop ownership check, then a consented Account Aggregator pull of 6-month bank data." />
          <JourneyCard n="05" title="Underwriting" body="Bureau tier, FOIR, and a named alt-data score combine into an explainable decision." />
          <JourneyCard n="06" title="Offer & eSign" body="Transparent APR, EMI, and total cost — accepted via Aadhaar eSign and eNACH mandate." />
          <JourneyCard n="07" title="Disbursal" body="Funds move by UPI, with a repayment schedule issued straight to DigiLocker." />
        </div>
      </section>

      <section className="section section--tinted" id="engine">
        <span className="section-eyebrow">Underwriting</span>
        <h2 className="section-title">A credit decision you can actually read</h2>
        <p className="section-body">
          Most lending demos treat the decision as a black box. Setu Credit's policy
          engine is a transparent rules stack — bureau tier, fixed-obligation-to-income
          ratio, and a named, sourced alternative-data score — and every decision ships
          with the specific evidence behind it.
        </p>
        <div className="engine-grid">
          <EngineCard
            title="Bureau tier"
            body="Score and history length set the base risk band — prime, near-prime, or subprime."
          />
          <EngineCard
            title="FOIR check"
            body="Fixed-obligation-to-income ratio caps total EMI at 55% of income, trimming the offer before rejecting it outright."
          />
          <EngineCard
            title="Alt-data score"
            body="UPI transaction frequency, inflow stability, utility bill regularity, and bounce history — each cited by name and source."
          />
        </div>
        <div className="signal-examples">
          <span className="signal-examples-label">Real signals the engine cites</span>
          <div className="signal-chip-row">
            <span className="signal-chip">"146 UPI transactions/month — source: PhonePe gig-platform payouts"</span>
            <span className="signal-chip">"98% on-time utility payments — source: BBPS electricity records via AA"</span>
            <span className="signal-chip">"0 bounces in 6 months — source: bank statement via Setu AA"</span>
          </div>
        </div>
      </section>

      <section className="section" id="demo">
        <span className="section-eyebrow">Live demo</span>
        <h2 className="section-title">Try the actual product below</h2>
        <p className="section-body">
          This isn't a screenshot — it's the real, running application. Pick a borrower
          profile and walk the full journey, including a live underwriting decision.
        </p>
        <div className="demo-embed-wrap">
          <PhoneFrame />
        </div>
        <button className="btn-primary demo-cta" onClick={onLaunchApp}>
          Open in full screen instead
        </button>
      </section>

      <footer className="landing-footer">
        <div className="footer-brand">
          <span className="brand-mark">S</span>
          <span className="brand-name">Setu Credit</span>
        </div>
        <p className="footer-note">
          Built for the Fintech course, PGDM 2025–27, Great Lakes Institute of Management,
          Gurgaon. A simulation for academic demonstration — no real Aadhaar, UPI, bureau,
          or Account Aggregator systems are contacted. "Setu NBFC Pvt. Ltd." referenced
          in-app is a fictional lending partner for this exercise.
        </p>
      </footer>
    </div>
  );
}

function LandingNav({ onLaunchApp }) {
  return (
    <nav className="landing-nav">
      <div className="landing-nav-brand">
        <span className="brand-mark">S</span>
        <span className="brand-name">Setu Credit</span>
      </div>
      <div className="landing-nav-links">
        <a href="#how">How it works</a>
        <a href="#engine">Underwriting</a>
        <a href="#demo">Demo</a>
      </div>
      <button className="btn-primary btn-primary--small" onClick={onLaunchApp}>
        Launch app
      </button>
    </nav>
  );
}

function ProofChip({ label, sub }) {
  return (
    <div className="proof-chip">
      <span className="proof-chip-label">{label}</span>
      <span className="proof-chip-sub">{sub}</span>
    </div>
  );
}

function JourneyCard({ n, title, body }) {
  return (
    <div className="journey-card">
      <span className="journey-card-n">{n}</span>
      <span className="journey-card-title">{title}</span>
      <span className="journey-card-body">{body}</span>
    </div>
  );
}

function EngineCard({ title, body }) {
  return (
    <div className="engine-card">
      <span className="engine-card-title">{title}</span>
      <span className="engine-card-body">{body}</span>
    </div>
  );
}
