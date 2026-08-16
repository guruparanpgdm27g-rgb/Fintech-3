import StageTracker from './StageTracker';
import { stageIndex } from '../lib/journey';

export default function Shell({ stageId, children, headerRight }) {
  const idx = stageIndex(stageId);
  return (
    <div className="shell">
      <header className="shell-header">
        <div className="brand">
          <span className="brand-mark">सेतु</span>
          <span className="brand-name">Setu Credit</span>
        </div>
        {headerRight}
      </header>
      {idx >= 0 && <StageTracker currentIndex={idx} />}
      <main className="shell-body">{children}</main>
      <footer className="shell-footer">
        Prototype simulation for academic demonstration. No real Aadhaar, UPI, or bureau systems are contacted.
      </footer>
    </div>
  );
}
