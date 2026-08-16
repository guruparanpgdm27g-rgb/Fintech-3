import { useState, useEffect } from 'react';
import { decide } from '../../lib/creditEngine';

export default function CreditStage({ profile, onNext, onReject }) {
  const [phase, setPhase] = useState('running');
  const [result, setResult] = useState(null);

  useEffect(() => {
    const r = decide(profile);
    setResult(r);
    const t = setTimeout(() => setPhase('done'), 1500);
    return () => clearTimeout(t);
  }, [profile]);

  return (
    <div className="stage-card">
      <span className="stage-eyebrow">Step 5 of 7</span>
      <h2>Credit underwriting</h2>
      <p className="stage-copy">
        Bureau enquiry, FOIR check, and alternative-data scoring run together to produce a
        transparent, explainable decision.
      </p>

      {phase === 'running' && (
        <div className="verifying-block">
          <div className="spinner" />
          <span>Running bureau enquiry and alt-data scoring model…</span>
        </div>
      )}

      {phase === 'done' && result && (
        <div className="result-block">
          <div className="score-row">
            <div className="score-tile">
              <span className="score-tile-label">Bureau score</span>
              <span className="score-tile-value mono">{profile.bureauScore ?? '—'}</span>
            </div>
            <div className="score-tile">
              <span className="score-tile-label">Alt-data score</span>
              <span className="score-tile-value mono">{result.altScore}/100</span>
            </div>
            <div className="score-tile">
              <span className="score-tile-label">FOIR</span>
              <span className="score-tile-value mono">{(result.foirValue * 100).toFixed(0)}%</span>
            </div>
          </div>

          <div className={`decision-banner decision-banner--${result.decision}`}>
            {result.decision === 'approve' && 'Approved'}
            {result.decision === 'refer' && 'Referred for manual underwriter review'}
            {result.decision === 'reject' && 'Not approved'}
          </div>

          <div className="reasons-panel">
            <span className="doc-panel-title">Underwriting rationale</span>
            <ul className="reasons-list">
              {result.reasons.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>

          {result.decision !== 'reject' ? (
            <button className="btn-primary" onClick={() => onNext(result)}>
              {result.decision === 'refer' ? 'Continue — provisional offer pending review' : 'View loan offer'}
            </button>
          ) : (
            <button className="btn-primary btn-primary--reject" onClick={onReject}>
              View decline details
            </button>
          )}
        </div>
      )}
    </div>
  );
}
