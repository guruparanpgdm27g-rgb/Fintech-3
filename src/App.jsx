import { useState } from 'react';
import './App.css';
import Shell from './components/Shell';
import HomeScreen from './components/HomeScreen';
import StartScreen from './components/StartScreen';
import ConsentStage from './components/stages/ConsentStage';
import EkycStage from './components/stages/EkycStage';
import DigilockerStage from './components/stages/DigilockerStage';
import BankStage from './components/stages/BankStage';
import CreditStage from './components/stages/CreditStage';
import OfferStage from './components/stages/OfferStage';
import DisbursalStage from './components/stages/DisbursalStage';
import RejectScreen from './components/stages/RejectScreen';

export default function App() {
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
