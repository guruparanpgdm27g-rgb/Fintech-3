import { useState } from 'react';

export default function ConsentStage({ profile, onNext }) {
  const [checks, setChecks] = useState({ terms: false, kyc: false, credit: false });
  const allChecked = checks.terms && checks.kyc && checks.credit;

  const toggle = (key) => setChecks((c) => ({ ...c, [key]: !c[key] }));

  return (
    <div className="stage-card">
      <span className="stage-eyebrow">Step 1 of 7</span>
      <h2>Consent to proceed</h2>
      <p className="stage-copy">
        Applying as <strong>{profile.kyc.name}</strong>. Before we verify your identity and assess
        your application, we need your explicit consent for each data pull — this mirrors the
        RBI Digital Lending Guidelines requirement for purpose-specific, revocable consent.
      </p>

      <div className="consent-list">
        <label className="consent-item">
          <input type="checkbox" checked={checks.terms} onChange={() => toggle('terms')} />
          <span>
            <strong>Terms & Key Fact Statement.</strong> I have read the loan terms, all-inclusive
            APR disclosure, and cooling-off period policy.
          </span>
        </label>
        <label className="consent-item">
          <input type="checkbox" checked={checks.kyc} onChange={() => toggle('kyc')} />
          <span>
            <strong>Identity verification.</strong> I authorise a one-time Aadhaar e-KYC pull and
            DigiLocker document fetch for identity and address verification.
          </span>
        </label>
        <label className="consent-item">
          <input type="checkbox" checked={checks.credit} onChange={() => toggle('credit')} />
          <span>
            <strong>Credit assessment.</strong> I authorise a bureau enquiry and an Account
            Aggregator pull of my bank transaction history for creditworthiness assessment.
          </span>
        </label>
      </div>

      <button className="btn-primary" disabled={!allChecked} onClick={onNext}>
        Proceed to e-KYC
      </button>
    </div>
  );
}
