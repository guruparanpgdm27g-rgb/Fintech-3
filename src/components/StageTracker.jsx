import { STAGES } from '../lib/journey';

export default function StageTracker({ currentIndex }) {
  const current = STAGES[currentIndex];
  const total = STAGES.length;

  return (
    <div className="stage-tracker">
      <div className="stage-tracker-top">
        <span className="stage-current-label">{current.label}</span>
        <span className="stage-count">{currentIndex + 1}/{total}</span>
      </div>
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
    </div>
  );
}
