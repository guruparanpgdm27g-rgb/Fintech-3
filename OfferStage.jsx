import { useState } from 'react';

export default function OfferStage({ profile, result, onNext }) {
  const [phase, setPhase] = useState('offer'); // offer | signing | signed
  const isReferred = result.decision === 'refer';

  const totalPayable = result.estimatedEmi * result.tenureMonths;
  const totalInterest = totalPayable - result.approvedAmount;

  const eSign = () => {
    setPhase('signing');
    setTimeout(() => setPhase('signed'), 1300);
  };

  return (
    <div className="stage-card">
      <span className="stage-eyebrow">Step 6 of 7</span>
      <h2>Loan offer</h2>

      {isReferred && (
        <div className="notice-banner">
          This offer is provisional, pending manual underwriter sign-off. In production, disbursal
          would pause here until review is complete.
        </div>
      )}

      <div className="offer-panel">
        <div className="offer-row offer-row--big">
          <span>Loan amount</span>
          <span className="mono">₹{result.approvedAmount.toLocaleString('en-IN')}</span>
        </div>
        <div className="offer-row">
          <span>Tenure</span>
          <span className="mono">{result.tenureMonths} months</span>
        </div>
        <div className="offer-row">
          <span>Annual percentage rate (APR)</span>
          <span className="mono">{result.apr}%</span>
        </div>
        <div className="offer-row">
          <span>Monthly EMI</span>
          <span className="mono">₹{result.estimatedEmi.toLocaleString('en-IN')}</span>
        </div>
        <div className="offer-row">
          <span>Total interest payable</span>
          <span className="mono">₹{totalInterest.toLocaleString('en-IN')}</span>
        </div>
        <div className="offer-row offer-row--total">
          <span>Total repayable</span>
          <span className="mono">₹{totalPayable.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <p className="hint-text">
        Key Fact Statement disclosed. A 3-day cooling-off period applies from disbursal, during
        which the loan may be foreclosed with no additional charge, per RBI Digital Lending
        Guidelines.
      </p>

      {phase === 'offer' && (
        <button className="btn-primary" onClick={eSign}>Accept & e-Sign agreement</button>
      )}

      {phase === 'signing' && (
        <div className="verifying-block">
          <div className="spinner" />
          <span>Generating Aadhaar eSign & eNACH mandate…</span>
        </div>
      )}

      {phase === 'signed' && (
        <div className="result-block">
          <div className="doc-panel">
            <span className="doc-panel-title">Agreement executed</span>
            <dl className="doc-fields">
              <div><dt>eSign</dt><dd>Completed via Aadhaar eSign</dd></div>
              <div><dt>eNACH mandate</dt><dd>Registered for EMI auto-debit</dd></div>
            </dl>
          </div>
          <button className="btn-primary" onClick={onNext}>Proceed to disbursal</button>
        </div>
      )}
    </div>
  );
}
