import { useState } from 'react';
import Shell from './Shell';
import HomeScreen from './HomeScreen';
import StartScreen from './StartScreen';
import ConsentStage from './stages/ConsentStage';
import EkycStage from './stages/EkycStage';
import DigilockerStage from './stages/DigilockerStage';
import BankStage from './stages/BankStage';
import CreditStage from './stages/CreditStage';
import OfferStage from './stages/OfferStage';
import DisbursalStage from './stages/DisbursalStage';
import RejectScreen from './stages/RejectScreen';

export default function LoanApp({ embedded = false }) {
  const [view, setView] = useState('home'); // 'home' | 'picker' | a stage id | 'rejected'
  const [profile, setProfile] = useState(null);
  const [creditResult, setCreditResult] = useState(null);

  const restart = () => {
    setProfile(null);
    setCreditResult(null);
    setView('home');
  };

  const goTo = (id) => setView(id);

  const selectProfile = (p) => {
    setProfile(p);
    setCreditResult(null);
    setView('consent');
  };

  const handleNavChange = (navId) => {
    if (navId === 'apply') {
      setProfile(null);
      setCreditResult(null);
      setView('picker');
    } else if (navId === 'home') {
      restart();
    } else {
      // Loans / Profile tabs are non-functional in this prototype — stay put,
      // but still register as the active tab for visual feedback.
      setView(navId === 'home' ? 'home' : view);
    }
  };

  const activeNav =
    view === 'home' ? 'home' :
    ['picker', 'consent', 'ekyc', 'digilocker', 'bank', 'credit', 'offer', 'disbursal', 'rejected'].includes(view) ? 'apply' :
    view;

  const isFlowStage = ['consent', 'ekyc', 'digilocker', 'bank', 'credit', 'offer', 'disbursal'].includes(view);

  return (
    <Shell
      stageId={isFlowStage ? view : null}
      activeNav={activeNav}
      onNavChange={handleNavChange}
      embedded={embedded}
    >
      {view === 'home' && <HomeScreen onApply={() => setView('picker')} />}

      {view === 'picker' && <StartScreen onSelect={selectProfile} />}

      {view === 'rejected' && profile && (
        <RejectScreen profile={profile} onRestart={restart} />
      )}

      {view === 'consent' && profile && (
        <ConsentStage profile={profile} onNext={() => goTo('ekyc')} />
      )}
      {view === 'ekyc' && profile && (
        <EkycStage profile={profile} onNext={() => goTo('digilocker')} />
      )}
      {view === 'digilocker' && profile && (
        <DigilockerStage profile={profile} onNext={() => goTo('bank')} />
      )}
      {view === 'bank' && profile && (
        <BankStage profile={profile} onNext={() => goTo('credit')} />
      )}
      {view === 'credit' && profile && (
        <CreditStage
          profile={profile}
          onNext={(result) => { setCreditResult(result); goTo('offer'); }}
          onReject={() => goTo('rejected')}
        />
      )}
      {view === 'offer' && profile && creditResult && (
        <OfferStage profile={profile} result={creditResult} onNext={() => goTo('disbursal')} />
      )}
      {view === 'disbursal' && profile && creditResult && (
        <DisbursalStage profile={profile} result={creditResult} onRestart={restart} />
      )}
    </Shell>
  );
}
