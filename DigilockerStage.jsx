import { useState } from 'react';

export default function DigilockerStage({ profile, onNext }) {
  const [phase, setPhase] = useState('connect'); // connect | fetching | done

  const connect = () => {
    setPhase('fetching');
    setTimeout(() => setPhase('done'), 1300);
  };

  return (
    <div className="stage-card">
      <span className="stage-eyebrow">Step 3 of 7</span>
      <h2>DigiLocker document pull</h2>
      <p className="stage-copy">
        Simulated DigiLocker consent-based fetch of PAN and address proof, issued directly by
        source (CBDT/UIDAI) so the lender never asks you to upload a scanned document.
      </p>

      {phase === 'connect' && (
        <div className="digilocker-connect">
          <div className="digilocker-badge">DigiLocker</div>
          <p className="hint-text">You'll be redirected to DigiLocker to authorise document sharing. (Simulated — no redirect occurs.)</p>
          <button className="btn-primary" onClick={connect}>Connect DigiLocker</button>
        </div>
      )}

      {phase === 'fetching' && (
        <div className="verifying-block">
          <div className="spinner" />
          <span>Fetching issued documents from DigiLocker…</span>
        </div>
      )}

      {phase === 'done' && (
        <div className="result-block">
          <div className="doc-panel">
            <span className="doc-panel-title">Documents retrieved</span>
            <dl className="doc-fields">
              <div><dt>PAN</dt><dd className="mono">{profile.kyc.pan}</dd></div>
              <div><dt>Address proof</dt><dd>Verified — matches Aadhaar e-KYC address</dd></div>
              <div><dt>Issuer</dt><dd>Income Tax Department (via DigiLocker)</dd></div>
            </dl>
          </div>
          <button className="btn-primary" onClick={onNext}>Proceed to bank verification</button>
        </div>
      )}
    </div>
  );
}
