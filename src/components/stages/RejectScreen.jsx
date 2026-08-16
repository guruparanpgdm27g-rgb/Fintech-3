export default function RejectScreen({ profile, onRestart }) {
  return (
    <div className="stage-card">
      <h2>Application not approved</h2>
      <p className="stage-copy">
        {profile.kyc.name}, based on the information verified today, we're unable to offer a loan
        at this time. This decision was based on bureau data and alternative cash-flow data as
        disclosed in your Key Fact Statement. You may request the detailed reason for this
        decision, and reapply after 30 days.
      </p>
      <button className="btn-primary" onClick={onRestart}>Simulate another profile</button>
    </div>
  );
}
