// Credit policy engine.
// Simulates a fintech unsecured personal loan decisioning stack:
// bureau score + income/obligation ratio + alternative-data signals
// (UPI transaction regularity, utility bill payment history, AA-pulled
// bank cash-flow) feeding into a simple, transparent policy matrix.
//
// This is intentionally a rules engine, not a black box — a viva panel
// should be able to see exactly why a profile was approved, referred,
// or rejected.

export const PROFILES = [
  {
    id: 'salaried-clean',
    label: 'Salaried, clean bureau',
    tagline: 'Prime borrower — thick file, high bureau score',
    kyc: {
      name: 'Aditya Menon',
      dob: '14-03-1994',
      aadhaarLast4: '4821',
      pan: 'ALMPM3921K',
      address: 'Flat 402, Prestige Falcon Towers, HSR Layout, Bengaluru, KA 560102',
    },
    bureauScore: 782,
    bureauHistoryMonths: 61,
    monthlyIncome: 95000,
    existingEMI: 8000,
    requestedAmount: 300000,
    requestedTenureMonths: 24,
    altData: {
      upiMonthlyTxnCount: 84,
      upiMonthlyInflow: 94500,
      utilityBillOnTimeRate: 0.98,
      avgBankBalance: 62000,
      bounceCount6m: 0,
    },
  },
  {
    id: 'gig-thin-file',
    label: 'Gig worker, thin file',
    tagline: 'No bureau history — assessed on alt-data alone',
    kyc: {
      name: 'Priya Shetty',
      dob: '02-11-1999',
      aadhaarLast4: '7734',
      pan: 'BXKPS7710Q',
      address: '12-B, Sai Krupa CHS, Andheri West, Mumbai, MH 400058',
    },
    bureauScore: null, // no bureau footprint
    bureauHistoryMonths: 0,
    monthlyIncome: 38000, // blended gig platform income
    existingEMI: 0,
    requestedAmount: 60000,
    requestedTenureMonths: 12,
    altData: {
      upiMonthlyTxnCount: 146, // high-frequency small-ticket gig earnings
      upiMonthlyInflow: 39200,
      utilityBillOnTimeRate: 0.91,
      avgBankBalance: 8400,
      bounceCount6m: 0,
    },
  },
  {
    id: 'near-prime-stress',
    label: 'Near-prime, mild stress',
    tagline: 'Moderate score, one recent bounce, referred for manual review',
    kyc: {
      name: 'Rohit Bansal',
      dob: '27-07-1990',
      aadhaarLast4: '1092',
      pan: 'CQRPB2245F',
      address: '9, Ashoka Enclave, Sector 34, Faridabad, HR 121003',
    },
    bureauScore: 668,
    bureauHistoryMonths: 38,
    monthlyIncome: 52000,
    existingEMI: 14000,
    requestedAmount: 200000,
    requestedTenureMonths: 24,
    altData: {
      upiMonthlyTxnCount: 52,
      upiMonthlyInflow: 51000,
      utilityBillOnTimeRate: 0.83,
      avgBankBalance: 3100,
      bounceCount6m: 1,
    },
  },
  {
    id: 'subprime-reject',
    label: 'Subprime, high risk',
    tagline: 'Low score, high obligation ratio, repeated bounces',
    kyc: {
      name: 'Sandeep Kumar',
      dob: '19-05-1988',
      aadhaarLast4: '5567',
      pan: 'DMNPK9981L',
      address: '221, Vivek Vihar Phase 1, Delhi 110095',
    },
    bureauScore: 512,
    bureauHistoryMonths: 44,
    monthlyIncome: 28000,
    existingEMI: 11000,
    requestedAmount: 150000,
    requestedTenureMonths: 18,
    altData: {
      upiMonthlyTxnCount: 21,
      upiMonthlyInflow: 24500,
      utilityBillOnTimeRate: 0.58,
      avgBankBalance: 900,
      bounceCount6m: 4,
    },
  },
  {
    id: 'young-professional',
    label: 'Young professional, building file',
    tagline: 'Short bureau history, strong alt-data compensates',
    kyc: {
      name: 'Ananya Iyer',
      dob: '08-01-2000',
      aadhaarLast4: '3345',
      pan: 'EFTPI6634N',
      address: '77, Gachibowli Rd, Serilingampally, Hyderabad, TG 500032',
    },
    bureauScore: 698,
    bureauHistoryMonths: 9,
    monthlyIncome: 61000,
    existingEMI: 0,
    requestedAmount: 120000,
    requestedTenureMonths: 12,
    altData: {
      upiMonthlyTxnCount: 97,
      upiMonthlyInflow: 60800,
      utilityBillOnTimeRate: 0.95,
      avgBankBalance: 34000,
      bounceCount6m: 0,
    },
  },
];

// --- Alt-data composite score (0-100) ---
// Used standalone for thin-file borrowers, and as a secondary check
// even where bureau data exists.
export function altDataScore(altData) {
  const {
    upiMonthlyTxnCount,
    upiMonthlyInflow,
    utilityBillOnTimeRate,
    avgBankBalance,
    bounceCount6m,
  } = altData;

  const txnFreqScore = Math.min(upiMonthlyTxnCount / 100, 1) * 25;
  const inflowStabilityScore = Math.min(upiMonthlyInflow / 60000, 1) * 20;
  const billScore = utilityBillOnTimeRate * 25;
  const balanceScore = Math.min(avgBankBalance / 40000, 1) * 15;
  const bouncePenalty = Math.min(bounceCount6m, 5) * 3;
  const bounceScore = Math.max(15 - bouncePenalty, 0);

  const total = txnFreqScore + inflowStabilityScore + billScore + balanceScore + bounceScore;
  return Math.round(Math.min(total, 100));
}

// --- Foir: fixed obligation to income ratio ---
export function foir(monthlyIncome, existingEMI, proposedEMI) {
  return (existingEMI + proposedEMI) / monthlyIncome;
}

// Rough EMI estimate for FOIR check during decisioning (before final offer math)
function estimateEmi(principal, months, annualRate) {
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

// --- Core decision engine ---
// Returns { decision, reasons[], approvedAmount, tenureMonths, apr, altScore, foirValue }
export function decide(profile) {
  const { bureauScore, monthlyIncome, existingEMI, requestedAmount, requestedTenureMonths, altData } = profile;
  const altScore = altDataScore(altData);
  const reasons = [];

  // Base rate card, adjusted by risk tier
  let apr = 24; // default subprime-ish ceiling
  let tier = 'reject';

  const hasThickBureau = bureauScore !== null && profile.bureauHistoryMonths >= 24;
  const hasThinBureau = bureauScore !== null && profile.bureauHistoryMonths > 0 && profile.bureauHistoryMonths < 24;
  const noBureau = bureauScore === null;

  // Tier assignment
  if (hasThickBureau && bureauScore >= 750 && altScore >= 60) {
    tier = 'approve';
    apr = 13.5;
    reasons.push(`Bureau score ${bureauScore} with ${profile.bureauHistoryMonths} months of history clears the prime threshold (≥750).`);
    reasons.push(`Alt-data composite score ${altScore}/100 confirms stable cash-flow behaviour.`);
  } else if (hasThickBureau && bureauScore >= 650 && bureauScore < 750) {
    if (altData.bounceCount6m >= 3 || altScore < 40) {
      tier = 'reject';
      reasons.push(`Bureau score ${bureauScore} is near-prime, but alt-data score ${altScore}/100 and ${altData.bounceCount6m} bounces in 6 months indicate active repayment stress.`);
    } else if (altData.bounceCount6m >= 1 || altScore < 55) {
      tier = 'refer';
      apr = 19;
      reasons.push(`Bureau score ${bureauScore} is near-prime; ${altData.bounceCount6m} bounce(s) in the last 6 months flags manual underwriter review before disbursal.`);
    } else {
      tier = 'approve';
      apr = 16.5;
      reasons.push(`Bureau score ${bureauScore} and clean alt-data (score ${altScore}/100) support approval at a standard near-prime rate.`);
    }
  } else if (hasThickBureau && bureauScore < 650) {
    tier = 'reject';
    reasons.push(`Bureau score ${bureauScore} falls below the subprime cutoff (650) for unsecured lending.`);
  } else if (hasThinBureau) {
    if (bureauScore >= 680 && altScore >= 55) {
      tier = 'approve';
      apr = 15.5;
      reasons.push(`Short bureau history (${profile.bureauHistoryMonths} months) but score ${bureauScore} plus strong alt-data (${altScore}/100) supports approval at a slightly conservative rate.`);
    } else {
      tier = 'refer';
      apr = 18.5;
      reasons.push(`Bureau history is short (${profile.bureauHistoryMonths} months); routing to alt-data-weighted manual review rather than auto-decisioning.`);
    }
  } else if (noBureau) {
    // Thin/no-file: alt-data becomes the primary signal
    if (altScore >= 65) {
      tier = 'approve';
      apr = 20;
      reasons.push('No bureau footprint — decision based entirely on alternative data.');
      reasons.push(`Alt-data composite score ${altScore}/100 (UPI transaction frequency, inflow stability, utility payment regularity) clears the no-bureau approval bar (≥65).`);
    } else if (altScore >= 45) {
      tier = 'refer';
      apr = 22;
      reasons.push(`No bureau footprint and alt-data score ${altScore}/100 is borderline — routed to manual underwriter review.`);
    } else {
      tier = 'reject';
      reasons.push(`No bureau footprint and alt-data score ${altScore}/100 is too weak to support unsecured lending.`);
    }
  }

  // FOIR check applies regardless of tier — can downgrade an approve to refer
  const proposedEmiEstimate = estimateEmi(requestedAmount, requestedTenureMonths, apr);
  const foirValue = foir(monthlyIncome, existingEMI, proposedEmiEstimate);

  let approvedAmount = requestedAmount;
  let tenureMonths = requestedTenureMonths;

  if (tier !== 'reject' && foirValue > 0.55) {
    // Try trimming loan amount to bring FOIR into policy band (≤0.55)
    const maxEmi = monthlyIncome * 0.55 - existingEMI;
    if (maxEmi <= 0) {
      tier = 'reject';
      reasons.push(`Fixed-obligation-to-income ratio of ${(foirValue * 100).toFixed(0)}% exceeds policy limit (55%) even before this loan; existing EMI already consumes too much of income.`);
    } else {
      const r = apr / 12 / 100;
      const n = tenureMonths;
      approvedAmount = Math.floor((maxEmi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n)));
      approvedAmount = Math.max(Math.floor(approvedAmount / 1000) * 1000, 0);
      if (approvedAmount < requestedAmount * 0.3 || approvedAmount < 10000) {
        tier = 'reject';
        reasons.push(`Requested amount of ₹${requestedAmount.toLocaleString('en-IN')} would breach the 55% FOIR policy limit; sustainable amount is too low to be viable.`);
      } else {
        tier = tier === 'approve' ? 'approve' : tier;
        reasons.push(`Requested amount trimmed from ₹${requestedAmount.toLocaleString('en-IN')} to ₹${approvedAmount.toLocaleString('en-IN')} to keep FOIR within the 55% policy limit.`);
      }
    }
  }

  return {
    decision: tier, // 'approve' | 'refer' | 'reject'
    reasons,
    approvedAmount: tier === 'reject' ? 0 : approvedAmount,
    tenureMonths,
    apr,
    altScore,
    foirValue,
    estimatedEmi: tier === 'reject' ? 0 : Math.round(estimateEmi(approvedAmount, tenureMonths, apr)),
  };
}
