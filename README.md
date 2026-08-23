# Setu Credit — Unsecured Retail Loan Onboarding Prototype

A working simulation of a fintech's digital onboarding journey for an unsecured personal
loan, built for the Fintech course group project. Simulates Aadhaar e-KYC, DigiLocker,
Account Aggregator bank data pull, alt-data-based credit underwriting, e-sign, and UPI
disbursal — entirely client-side, no real APIs are called.

## What's inside

- **A public landing page** (`src/components/LandingPage.jsx`) — hero, how-it-works,
  a transparent breakdown of the underwriting engine, and the live app embedded
  in a phone-frame mockup you can actually use inline.
- **The live app itself** (`src/components/LoanApp.jsx`), reusable both embedded
  (inside the landing page's phone frame) and standalone at `/#/app` (full-screen,
  what your QR code should point to for the phone demo requirement).
- **5 borrower profiles** (`src/lib/creditEngine.js`) spanning the full decision spread:
  prime salaried approval, gig-worker thin-file approval (alt-data only), near-prime
  refer-for-review, subprime reject, and short-history young-professional approval.
- **A rules-based credit engine** — bureau tier + FOIR (fixed obligation to income ratio)
  + a named, sourced alt-data score built from UPI transaction frequency, inflow
  stability, utility bill payment regularity, average balance, and bounce count, each
  citing the specific data source (e.g. "PhonePe gig-platform payouts", "BBPS electricity
  records via AA"). Every decision comes with a plain-English, evidence-backed rationale.
- **7-stage journey**: Consent → e-KYC (Aadhaar) → DigiLocker → Bank/AA → Underwriting →
  Offer & e-Sign → Disbursal.

## Routes

- `/` — the public landing page (marketing copy, journey explainer, underwriting
  transparency section, and the live app embedded in a phone-frame mockup)
- `/#/app` — the standalone, full-screen app. **This is the URL your QR code should
  point to**, since it's the actual phone-usable product without landing-page chrome.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Deploy it live (for your QR code)

The easiest free option is **Vercel**:

1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click "Add New → Project",
   select your repo. Vercel auto-detects Vite — just click Deploy.
3. You'll get a live URL like `https://your-project.vercel.app`.
4. Generate a QR code for that URL at [qr-code-generator.com](https://www.qr-code-generator.com/)
   or any free QR tool, and put it on your slide/resume as required.

**Netlify** works the same way (drag-and-drop the `dist/` folder after `npm run build`,
or connect the GitHub repo for auto-deploys).

## Customizing for your team

- **Change/add borrower profiles or tweak the credit policy**: edit `src/lib/creditEngine.js`.
  The `PROFILES` array and the `decide()` function are both plain, commented logic — no
  framework magic — so it's easy for your credit/analytics-focused teammate to adjust
  thresholds (bureau cutoffs, FOIR limit, alt-data weights) and explain the policy live.
- **Change branding/copy**: `src/components/Shell.jsx` (header), `src/components/StartScreen.jsx`
  (landing copy).
- **Add RBI/legal language**: `src/components/stages/ConsentStage.jsx` and `OfferStage.jsx`
  already reference Key Fact Statement and cooling-off period — extend these for your
  compliance teammate's role-play segment.
- **Visual design tokens** (colors, fonts): all defined as CSS variables at the top of
  `src/index.css` — change once, applies everywhere.

## Suggested viva talking points

- Why the alt-data score formula weights transaction frequency and bill-payment regularity
  the way it does (ties to your KreditBee DPDP/alternative-data underwriting work).
- Why FOIR (fixed-obligation-to-income ratio) can downgrade an otherwise-approved bureau
  score — and how the engine trims the loan amount rather than outright rejecting when
  FOIR is breached.
- Why the near-prime profile with one bounce is *referred* rather than auto-approved or
  auto-rejected — mirrors real fintech policy of routing borderline cases to human
  underwriters rather than fully automating every decision.
