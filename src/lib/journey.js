export const STAGES = [
  { id: 'consent', label: 'Consent', stamp: 'CONSENT' },
  { id: 'ekyc', label: 'e-KYC', stamp: 'AADHAAR' },
  { id: 'digilocker', label: 'DigiLocker', stamp: 'PAN' },
  { id: 'bank', label: 'Bank & AA', stamp: 'AA' },
  { id: 'credit', label: 'Underwriting', stamp: 'CREDIT' },
  { id: 'offer', label: 'Offer', stamp: 'OFFER' },
  { id: 'disbursal', label: 'Disbursal', stamp: 'UPI' },
];

export function stageIndex(id) {
  return STAGES.findIndex((s) => s.id === id);
}
