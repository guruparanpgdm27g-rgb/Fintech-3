import { STAGES } from '../lib/journey';

export default function StageTracker({ currentIndex }) {
  return (
    <div className="stage-tracker">
      {STAGES.map((stage, i) => {
        const state = i < currentIndex ? 'done' : i === currentIndex ? 'active' : 'pending';
        return (
          <div className="stage-item" key={stage.id}>
            <div className={`stamp stamp--${state}`}>
              {state === 'done' ? (
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                  <path d="M4 12.5L9.5 18L20 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span className="stamp-dot" />
              )}
            </div>
            <span className={`stage-label stage-label--${state}`}>{stage.label}</span>
            {i < STAGES.length - 1 && <div className={`stage-connector ${i < currentIndex ? 'stage-connector--done' : ''}`} />}
          </div>
        );
      })}
    </div>
  );
}
