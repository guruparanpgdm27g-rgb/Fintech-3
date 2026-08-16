import { useState } from 'react';

export default function EkycStage({ profile, onNext }) {
  const [phase, setPhase] = useState('form'); // form | otp | verifying | done
  const [aadhaar, setAadhaar] = useState('XXXX XXXX ' + profile.kyc.aadhaarLast4);
  const [otp, setOtp] = useState('');

  const requestOtp = (e) => {
    e.preventDefault();
    setPhase('otp');
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    setPhase('verifying');
    setTimeout(() => setPhase('done'), 1100);
  };

  return (
    <div className="stage-card">
      <span className="stage-eyebrow">Step 2 of 7</span>
      <h2>Aadhaar e-KYC</h2>
      <p className="stage-copy">
        Simulated UIDAI e-KYC via OTP-based authentication. In production this calls UIDAI's
        e-KYC API and returns a masked demographic XML — no biometric or Aadhaar number is
        stored by the lender beyond the masked reference.
      </p>

      {phase === 'form' && (
        <form onSubmit={requestOtp} className="form-block">
          <label className="field">
            <span className="field-label">Aadhaar number</span>
            <input value={aadhaar} onChange={(e) => setAadhaar(e.target.value)} className="field-input field-input--mono" />
          </label>
          <button type="submit" className="btn-primary">Send OTP to registered mobile</button>
        </form>
      )}

      {phase === 'otp' && (
        <form onSubmit={verifyOtp} className="form-block">
          <p className="hint-text">
            OTP sent to mobile linked with Aadhaar ending {profile.kyc.aadhaarLast4}. (Simulation — use <code>000000</code>.)
          </p>
          <label className="field">
            <span className="field-label">Enter OTP</span>
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              className="field-input field-input--mono"
              placeholder="000000"
            />
          </label>
          <button type="submit" className="btn-primary" disabled={otp.length < 6}>Verify</button>
        </form>
      )}

      {phase === 'verifying' && (
        <div className="verifying-block">
          <div className="spinner" />
          <span>Authenticating with UIDAI e-KYC service…</span>
        </div>
      )}

      {phase === 'done' && (
        <div className="result-block">
          <div className="doc-panel">
            <span className="doc-panel-title">e-KYC record retrieved</span>
            <dl className="doc-fields">
              <div><dt>Name</dt><dd>{profile.kyc.name}</dd></div>
              <div><dt>Date of birth</dt><dd>{profile.kyc.dob}</dd></div>
              <div><dt>Aadhaar</dt><dd className="mono">XXXX XXXX {profile.kyc.aadhaarLast4}</dd></div>
              <div><dt>Address</dt><dd>{profile.kyc.address}</dd></div>
            </dl>
          </div>
          <button className="btn-primary" onClick={onNext}>Proceed to DigiLocker</button>
        </div>
      )}
    </div>
  );
}
