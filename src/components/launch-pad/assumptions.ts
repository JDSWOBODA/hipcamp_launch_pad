import type { ListingIncentive } from './incentives';

export const monthOneBooked = 39;
export const monthThreeBooked = 54;
export const monthSixUnbooked = 38;
export const monthOneUnbooked = 100 - monthOneBooked;
export const treatmentShare = 50;
export const defaultIncentive = 'None';
export const planningEstimates = [
  [100, 20], [400, 10], [1000, 6], [1500, 5],
] as const;

export const timingAndCostDefaults = { reviewLag: '', coachingCost: '' };

export function calculatorDefaults(eligible: number) {
  return { incentive: defaultIncentive as ListingIncentive, costPercent: '16.67', value: '120', lift: '10', nights: '2', movedShare: '25', cohort: String(eligible) };
}

export function isPlanningValue(value: string, max = Infinity) {
  const amount = Number(value);
  return value !== '' && Number.isFinite(amount) && amount >= 0 && amount <= max;
}

export const assumptions = [
  { assumption: 'Booked in month one', value: `${monthOneBooked}%`, type: 'Brief', note: 'Overall first-booking rate, not the gate-passing baseline.' },
  { assumption: 'Booked by month three', value: `${monthThreeBooked}%`, type: 'Brief', note: 'Cumulative first bookings.' },
  { assumption: 'Unbooked at six months', value: `${monthSixUnbooked}%`, type: 'Brief', note: 'Listings still without a first booking.' },
  { assumption: 'Unbooked after month one', value: `${monthOneUnbooked}%`, type: 'Arithmetic', note: 'Complement of the month-one booking rate.' },
  { assumption: 'Treatment share', value: `${treatmentShare}%`, type: 'Assumed', note: 'The test and holdout groups are the same size.' },
  { assumption: 'Test-size table', value: planningEstimates.map(([size, lift]) => `${size.toLocaleString('en-US')} per group: about ${lift} points`), type: 'Assumed', note: 'Planning estimate, not measured lift.' },
  { assumption: 'Incentive', value: defaultIncentive === 'None' ? 'Off by default' : defaultIncentive, type: 'Assumed', note: 'The initial test starts without a subsidy.' },
  { assumption: 'Review lag', field: 'reviewLag', unit: 'days', note: 'Time from booking to review. Confirm with Analytics before setting the test duration.' },
  { assumption: 'Coaching cost', field: 'coachingCost', unit: '$ per listing', note: 'A planning input, not a measured cost.' },
  { assumption: 'Incentive cost per first booking', field: 'costPercent', unit: '% of booking value', note: 'Applied to Value per first booking in the selected market scenario, only when an incentive is selected.' },
] as const;
