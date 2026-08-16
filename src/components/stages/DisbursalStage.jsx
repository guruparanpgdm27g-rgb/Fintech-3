import { useState, useEffect } from 'react';

export default function DisbursalStage({ profile, result, onRestart }) {
  const [phase, setPhase] = useState('processing');

  useEffect(() => {
    const t = setTimeout(() => setPhase('done'), 1600);
    return () => clearTimeout(t);
  }, []);

  const refId = 'SETU' + Math.abs(hashCode(profile.id + Date.now())).toString().slice(0, 10);

  return (
    <div className="stage-card">
      <span className="stage-eyebrow">Step 7 of 7</span>
      <h2>Disbursal</h2>

      {phase === 'processing' && (
        <div className="verifying-block">
          <div className="spinner" />
          <span>Initiating UPI credit to registered bank account…</span>
        </div>
      )}

      {phase === 'done' && (
        <div className="result-block">
          <div className="disbursal-stamp">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
              <path d="M4 12.5L9.5 18L20 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="doc-panel">
            <span className="doc-panel-title">Funds disbursed</span>
            <dl className="doc-fields">
              <div><dt>Amount credited</dt><dd className="mono">₹{result.approvedAmount.toLocaleString('en-IN')}</dd></div>
              <div><dt>Mode</dt><dd>UPI (IMPS fallback)</dd></div>
              <div><dt>Reference ID</dt><dd className="mono">{refId}</dd></div>
              <div><dt>First EMI due</dt><dd>30 days from today</dd></div>
            </dl>
          </div>
          <p className="hint-text">
            Loan account statement and repayment schedule have been sent to your registered
            email and are available in DigiLocker as an issued document.
          </p>
          <button className="btn-primary" onClick={onRestart}>Simulate another profile</button>
        </div>
      )}
    </div>
  );
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
