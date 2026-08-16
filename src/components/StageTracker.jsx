import { STAGES } from '../lib/journey';

export default function StageTracker({ currentIndex }) {
  const current = STAGES[currentIndex];
  const total = STAGES.length;

  return (
    <div className="stage-tracker">
      <div className="stage-rail">
        {STAGES.map((stage, i) => (
          <div className="stage-segment" key={stage.id}>
            <div
              className="stage-segment-fill"
              style={{ width: i < currentIndex ? '100%' : i === currentIndex ? '55%' : '0%' }}
            />
          </div>
        ))}
      </div>
      <span className="stage-current-label">
        Step {currentIndex + 1} of {total} <span>— {current.label}</span>
      </span>
    </div>
  );
}
