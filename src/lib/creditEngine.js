// Credit policy engine.
// Simulates a fintech unsecured personal loan decisioning stack:
// bureau score + income/obligation ratio + alternative-data signals
// (UPI transaction regularity, utility bill payment history, AA-pulled
// bank cash-flow) feeding into a simple, transparent policy matrix.
//
// This is intentionally a rules engine, not a black box — a viva panel
// should be able to see exactly why a profile was approved, referred,
// or rejected, and which named data source each signal came from.
//
// Alt-data sources modelled here (each altData object below documents
// which real-world source it represents):
//   - UPI transaction history      → pulled via Account Aggregator (AA) from
//                                     the applicant's UPI-linked bank account
//                                     (e.g. PhonePe/GPay/Paytm rails, HDFC/ICICI AA)
//   - Utility bill payment record  → electricity/DTH/broadband payment history,
//                                     sourced via Account Aggregator "utility" FIP
//                                     (e.g. BBPS-linked Bharat Bill Payment records)
//   - Bank balance & bounce history→ 6-month bank statement via AA (Account
//                                     Aggregator, e.g. Setu AA, Finvu, OneMoney)
//   - Mobile/device signals        → recharge regularity as a income-proxy
//     (used for the gig-worker profile only, where bureau data doesn't exist)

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
      upiSource: 'Google Pay + HDFC Bank (via Account Aggregator)',
      utilityBillOnTimeRate: 0.98,
      utilitySource: 'BSES electricity + Airtel broadband (BBPS records via AA)',
      avgBankBalance: 62000,
      bounceCount6m: 0,
      bankSource: 'HDFC Bank salary account, 6-month statement via Setu AA',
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
      upiSource: 'PhonePe — Swiggy/Zomato/Uber gig-platform payout deposits',
      utilityBillOnTimeRate: 0.91,
      utilitySource: 'Prepaid mobile recharge regularity (Jio, via AA device-linked FIP)',
      avgBankBalance: 8400,
      bounceCount6m: 0,
      bankSource: 'Kotak 811 savings account, 6-month statement via Finvu AA',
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
      upiSource: 'Paytm + Axis Bank (via Account Aggregator)',
      utilityBillOnTimeRate: 0.83,
      utilitySource: 'Tata Power electricity + Jio Fiber (BBPS records via AA)',
      avgBankBalance: 3100,
      bounceCount6m: 1,
      bankSource: 'Axis Bank account, 6-month statement via OneMoney AA',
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
      upiSource: 'Paytm + Union Bank of India (via Account Aggregator)',
      utilityBillOnTimeRate: 0.58,
      utilitySource: 'BSES electricity (BBPS records via AA) — repeated late payments',
      avgBankBalance: 900,
      bounceCount6m: 4,
      bankSource: 'Union Bank account, 6-month statement via Finvu AA',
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
      upiSource: 'Google Pay + ICICI Bank (via Account Aggregator)',
      utilityBillOnTimeRate: 0.95,
      utilitySource: 'Adani Electricity + ACT Fibernet (BBPS records via AA)',
      avgBankBalance: 34000,
      bounceCount6m: 0,
      bankSource: 'ICICI Bank salary account, 6-month statement via Setu AA',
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

// Breaks the composite alt-data score into its named, sourced components —
// used to generate specific, evidence-backed reasons instead of a single
// opaque number. Each component records the underlying data source so the
// rationale can say *where* the signal came from, not just what it was.
export function altDataBreakdown(altData) {
  const {
    upiMonthlyTxnCount,
    upiMonthlyInflow,
    upiSource,
    utilityBillOnTimeRate,
    utilitySource,
    avgBankBalance,
    bounceCount6m,
    bankSource,
  } = altData;

  return [
    {
      key: 'upiFrequency',
      label: 'UPI transaction frequency',
      source: upiSource,
      value: `${upiMonthlyTxnCount} transactions/month`,
      score: Math.round(Math.min(upiMonthlyTxnCount / 100, 1) * 25),
      maxScore: 25,
      positive: upiMonthlyTxnCount >= 50,
    },
    {
      key: 'inflowStability',
      label: 'Monthly inflow stability',
      source: upiSource,
      value: `₹${upiMonthlyInflow.toLocaleString('en-IN')}/month average credit`,
      score: Math.round(Math.min(upiMonthlyInflow / 60000, 1) * 20),
      maxScore: 20,
      positive: upiMonthlyInflow >= 35000,
    },
    {
      key: 'billPayment',
      label: 'Utility bill payment regularity',
      source: utilitySource,
      value: `${Math.round(utilityBillOnTimeRate * 100)}% on-time over trailing 12 months`,
      score: Math.round(utilityBillOnTimeRate * 25),
      maxScore: 25,
      positive: utilityBillOnTimeRate >= 0.85,
    },
    {
      key: 'bankBalance',
      label: 'Average bank balance',
      source: bankSource,
      value: `₹${avgBankBalance.toLocaleString('en-IN')} average (6-month)`,
      score: Math.round(Math.min(avgBankBalance / 40000, 1) * 15),
      maxScore: 15,
      positive: avgBankBalance >= 15000,
    },
    {
      key: 'bounces',
      label: 'Payment bounces / returns',
      source: bankSource,
      value: `${bounceCount6m} bounce${bounceCount6m === 1 ? '' : 's'} in last 6 months`,
      score: Math.max(15 - Math.min(bounceCount6m, 5) * 3, 0),
      maxScore: 15,
      positive: bounceCount6m === 0,
    },
  ];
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

// Picks the 1-2 alt-data components that most explain the decision direction,
// and phrases them as a specific, sourced sentence — e.g. naming the UPI app,
// the electricity provider, or the AA-pulled bank account. Used to make each
// decision's rationale concrete rather than a bare score reference.
function citeAltDataSignals(breakdown, { wantPositive, count = 2 }) {
  const sorted = [...breakdown]
    .filter((c) => c.positive === wantPositive)
    .sort((a, b) => {
      const aGap = wantPositive ? a.score / a.maxScore : 1 - a.score / a.maxScore;
      const bGap = wantPositive ? b.score / b.maxScore : 1 - b.score / b.maxScore;
      return bGap - aGap;
    })
    .slice(0, count);

  return sorted.map(
    (c) => `${c.label}: ${c.value} (source: ${c.source}).`
  );
}

// --- Core decision engine ---
// Returns { decision, reasons[], approvedAmount, tenureMonths, apr, altScore, foirValue, altBreakdown }
export function decide(profile) {
  const { bureauScore, monthlyIncome, existingEMI, requestedAmount, requestedTenureMonths, altData } = profile;
  const altScore = altDataScore(altData);
  const altBreakdown = altDataBreakdown(altData);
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
    reasons.push(`Bureau score ${bureauScore} with ${profile.bureauHistoryMonths} months of credit history clears the prime approval threshold (≥750), sourced from a bureau enquiry (e.g. CIBIL/Experian pull).`);
    reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: true, count: 2 }));
    reasons.push(`Combined alt-data composite score: ${altScore}/100 — confirms stable cash-flow behaviour independently of the bureau score.`);
  } else if (hasThickBureau && bureauScore >= 650 && bureauScore < 750) {
    if (altData.bounceCount6m >= 3 || altScore < 40) {
      tier = 'reject';
      reasons.push(`Bureau score ${bureauScore} is near-prime (650–750 band), but supporting alt-data is weak (composite ${altScore}/100).`);
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: false, count: 2 }));
    } else if (altData.bounceCount6m >= 1 || altScore < 55) {
      tier = 'refer';
      apr = 19;
      reasons.push(`Bureau score ${bureauScore} is near-prime; alt-data composite ${altScore}/100 shows one or more caution signals, so this is routed to manual underwriter review rather than auto-decisioned.`);
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: false, count: 1 }));
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: true, count: 1 }));
    } else {
      tier = 'approve';
      apr = 16.5;
      reasons.push(`Bureau score ${bureauScore} (near-prime) combined with a clean alt-data profile (composite ${altScore}/100) supports approval at a standard near-prime rate.`);
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: true, count: 2 }));
    }
  } else if (hasThickBureau && bureauScore < 650) {
    tier = 'reject';
    reasons.push(`Bureau score ${bureauScore} falls below the subprime cutoff (650) for unsecured lending, per bureau enquiry.`);
    reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: false, count: 2 }));
  } else if (hasThinBureau) {
    if (bureauScore >= 680 && altScore >= 55) {
      tier = 'approve';
      apr = 15.5;
      reasons.push(`Bureau history is short (${profile.bureauHistoryMonths} months) but the available score (${bureauScore}) is strong, and alt-data corroborates it (composite ${altScore}/100).`);
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: true, count: 2 }));
    } else {
      tier = 'refer';
      apr = 18.5;
      reasons.push(`Bureau history is short (${profile.bureauHistoryMonths} months); routing to alt-data-weighted manual review rather than auto-decisioning on a thin file.`);
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: true, count: 1 }));
    }
  } else if (noBureau) {
    // Thin/no-file: alt-data becomes the primary signal
    if (altScore >= 65) {
      tier = 'approve';
      apr = 20;
      reasons.push('No bureau footprint (new-to-credit applicant) — decision based entirely on alternative data pulled via Account Aggregator consent.');
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: true, count: 3 }));
      reasons.push(`Combined alt-data composite score: ${altScore}/100, clearing the no-bureau approval bar (≥65).`);
    } else if (altScore >= 45) {
      tier = 'refer';
      apr = 22;
      reasons.push(`No bureau footprint and alt-data composite ${altScore}/100 is borderline — routed to manual underwriter review rather than auto-approved or auto-rejected.`);
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: true, count: 1 }));
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: false, count: 1 }));
    } else {
      tier = 'reject';
      reasons.push(`No bureau footprint and alt-data composite ${altScore}/100 is too weak to support unsecured lending on its own.`);
      reasons.push(...citeAltDataSignals(altBreakdown, { wantPositive: false, count: 2 }));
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
      reasons.push(`Fixed-obligation-to-income ratio (FOIR) of ${(foirValue * 100).toFixed(0)}% exceeds the 55% policy limit even before this loan — existing EMI of ₹${existingEMI.toLocaleString('en-IN')} already consumes too much of monthly income (₹${monthlyIncome.toLocaleString('en-IN')}), per Account Aggregator bank statement analysis.`);
    } else {
      const r = apr / 12 / 100;
      const n = tenureMonths;
      approvedAmount = Math.floor((maxEmi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n)));
      approvedAmount = Math.max(Math.floor(approvedAmount / 1000) * 1000, 0);
      if (approvedAmount < requestedAmount * 0.3 || approvedAmount < 10000) {
        tier = 'reject';
        reasons.push(`Requested amount of ₹${requestedAmount.toLocaleString('en-IN')} would breach the 55% FOIR policy limit; the sustainable amount is too low to be a viable unsecured loan.`);
      } else {
        reasons.push(`Requested amount trimmed from ₹${requestedAmount.toLocaleString('en-IN')} to ₹${approvedAmount.toLocaleString('en-IN')} to keep FOIR within the 55% policy limit (existing EMI ₹${existingEMI.toLocaleString('en-IN')} on income of ₹${monthlyIncome.toLocaleString('en-IN')}).`);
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
    altBreakdown,
    foirValue,
    estimatedEmi: tier === 'reject' ? 0 : Math.round(estimateEmi(approvedAmount, tenureMonths, apr)),
  };
}
