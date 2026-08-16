import { useState } from 'react';

export default function BankStage({ profile, onNext }) {
  const [phase, setPhase] = useState('penny'); // penny | aa | done
  const { altData } = profile;

  const doPenny = () => {
    setPhase('verifying-penny');
    setTimeout(() => setPhase('aa'), 1000);
  };

  const doAA = () => {
    setPhase('verifying-aa');
    setTimeout(() => setPhase('done'), 1300);
  };

  return (
    <div className="stage-card">
      <span className="stage-eyebrow">Step 4 of 7</span>
      <h2>Bank verification & Account Aggregator</h2>
      <p className="stage-copy">
        Penny-drop confirms the account holder name matches KYC. The Account Aggregator (AA)
        framework then pulls consented, encrypted bank statement data for cash-flow-based
        underwriting — no PDFs, no screen-scraping.
      </p>

      {phase === 'penny' && (
        <div className="digilocker-connect">
          <p className="hint-text">₹1 penny-drop transfer to confirm account ownership.</p>
          <button className="btn-primary" onClick={doPenny}>Run penny-drop verification</button>
        </div>
      )}

      {phase === 'verifying-penny' && (
        <div className="verifying-block">
          <div className="spinner" />
          <span>Confirming account holder name match…</span>
        </div>
      )}

      {phase === 'aa' && (
        <div className="digilocker-connect">
          <div className="digilocker-badge digilocker-badge--stamp">Account Aggregator</div>
          <p className="hint-text">
            Name matched: <strong>{profile.kyc.name}</strong>. Now fetching 6-month transaction
            history via your AA app for cash-flow underwriting.
          </p>
          <button className="btn-primary" onClick={doAA}>Authorise AA data pull</button>
        </div>
      )}

      {phase === 'verifying-aa' && (
        <div className="verifying-block">
          <div className="spinner" />
          <span>Pulling consented bank statement data…</span>
        </div>
      )}

      {phase === 'done' && (
        <div className="result-block">
          <div className="doc-panel">
            <span className="doc-panel-title">Cash-flow data retrieved</span>
            <dl className="doc-fields">
              <div><dt>Avg. monthly UPI inflow</dt><dd className="mono">₹{altData.upiMonthlyInflow.toLocaleString('en-IN')}</dd></div>
              <div><dt>UPI transactions / month</dt><dd className="mono">{altData.upiMonthlyTxnCount}</dd></div>
              <div><dt>Avg. bank balance</dt><dd className="mono">₹{altData.avgBankBalance.toLocaleString('en-IN')}</dd></div>
              <div><dt>Bounces (6 months)</dt><dd className="mono">{altData.bounceCount6m}</dd></div>
              <div><dt>Utility bill on-time rate</dt><dd className="mono">{Math.round(altData.utilityBillOnTimeRate * 100)}%</dd></div>
            </dl>
          </div>
          <button className="btn-primary" onClick={onNext}>Proceed to underwriting</button>
        </div>
      )}
    </div>
  );
}
