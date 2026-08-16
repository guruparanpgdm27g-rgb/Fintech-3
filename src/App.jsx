import { useState } from 'react';
import './App.css';
import Shell from './components/Shell';
import StartScreen from './components/StartScreen';
import ConsentStage from './components/stages/ConsentStage';
import EkycStage from './components/stages/EkycStage';
import DigilockerStage from './components/stages/DigilockerStage';
import BankStage from './components/stages/BankStage';
import CreditStage from './components/stages/CreditStage';
import OfferStage from './components/stages/OfferStage';
import DisbursalStage from './components/stages/DisbursalStage';
import RejectScreen from './components/stages/RejectScreen';

const FLOW = ['consent', 'ekyc', 'digilocker', 'bank', 'credit', 'offer', 'disbursal'];

export default function App() {
  const [profile, setProfile] = useState(null);
  const [stageId, setStageId] = useState(null); // null = start screen
  const [creditResult, setCreditResult] = useState(null);
  const [rejected, setRejected] = useState(false);

  const restart = () => {
    setProfile(null);
    setStageId(null);
    setCreditResult(null);
    setRejected(false);
  };

  const goTo = (id) => setStageId(id);

  const selectProfile = (p) => {
    setProfile(p);
    setRejected(false);
    setCreditResult(null);
    setStageId('consent');
  };

  const headerRight = profile && !rejected ? (
    <button className="btn-text" onClick={restart}>Start over</button>
  ) : null;

  if (!profile || stageId === null) {
    return (
      <Shell stageId={null} headerRight={headerRight}>
        <StartScreen onSelect={selectProfile} />
      </Shell>
    );
  }

  if (rejected) {
    return (
      <Shell stageId="credit" headerRight={<button className="btn-text" onClick={restart}>Start over</button>}>
        <RejectScreen profile={profile} onRestart={restart} />
      </Shell>
    );
  }

  return (
    <Shell stageId={stageId} headerRight={headerRight}>
      {stageId === 'consent' && (
        <ConsentStage profile={profile} onNext={() => goTo('ekyc')} />
      )}
      {stageId === 'ekyc' && (
        <EkycStage profile={profile} onNext={() => goTo('digilocker')} />
      )}
      {stageId === 'digilocker' && (
        <DigilockerStage profile={profile} onNext={() => goTo('bank')} />
      )}
      {stageId === 'bank' && (
        <BankStage profile={profile} onNext={() => goTo('credit')} />
      )}
      {stageId === 'credit' && (
        <CreditStage
          profile={profile}
          onNext={(result) => { setCreditResult(result); goTo('offer'); }}
          onReject={() => setRejected(true)}
        />
      )}
      {stageId === 'offer' && creditResult && (
        <OfferStage profile={profile} result={creditResult} onNext={() => goTo('disbursal')} />
      )}
      {stageId === 'disbursal' && creditResult && (
        <DisbursalStage profile={profile} result={creditResult} onRestart={restart} />
      )}
    </Shell>
  );
}
