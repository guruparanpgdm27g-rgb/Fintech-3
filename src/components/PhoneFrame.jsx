import LoanApp from './LoanApp';

export default function PhoneFrame() {
  return (
    <div className="phone-frame">
      <div className="phone-frame-notch" />
      <div className="phone-frame-screen">
        <LoanApp embedded />
      </div>
      <div className="phone-frame-home-bar" />
    </div>
  );
}
