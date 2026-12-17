const storageKey = 'launch-pad:virtual-onsite';

export const guardrails = [
  { id: 'rating', label: 'Rating drop (points)' },
  { id: 'cancellations', label: 'Cancellation increase (pp)' },
  { id: 'refunds', label: 'Refund increase (pp)' },
  { id: 'contacts', label: 'Support-contact increase (pp)' },
] as const;

export const initialScenario = {
  step: 0 as 0 | 1 | 2,
  photosFixed: false,
  pricingFixed: false,
  coachingCost: '',
  coachAnswerShown: false,
  comparableRange: { low: '', high: '' },
  coachingQuality: { changedOrRejected: '', accepted: '' },
  matchEnabled: false,
  thresholds: { rating: '', cancellations: '', refunds: '', contacts: '' },
  decisionShown: false,
};

export type OnsiteScenario = typeof initialScenario;

export function readOnsiteScenario(): OnsiteScenario {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null');
    if (!saved) return initialScenario;
    const photosFixed = saved.photosFixed === true;
    const pricingFixed = saved.pricingFixed === true;
    const step = photosFixed && pricingFixed && (saved.step === 1 || saved.step === 2) ? saved.step : 0;
    const placeholder = (value: unknown, max = Infinity) => typeof value === 'string' && value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= max ? value : '';
    return {
      step, photosFixed, pricingFixed,
      coachingCost: placeholder(saved.coachingCost),
      coachAnswerShown: saved.coachAnswerShown === true,
      comparableRange: { low: placeholder(saved.comparableRange?.low), high: placeholder(saved.comparableRange?.high) },
      coachingQuality: {
        changedOrRejected: placeholder(saved.coachingQuality?.changedOrRejected, 100),
        accepted: placeholder(saved.coachingQuality?.accepted, 100),
      },
      matchEnabled: photosFixed && pricingFixed && saved.matchEnabled === true,
      thresholds: {
        rating: placeholder(saved.thresholds?.rating),
        cancellations: placeholder(saved.thresholds?.cancellations),
        refunds: placeholder(saved.thresholds?.refunds),
        contacts: placeholder(saved.thresholds?.contacts),
      },
      decisionShown: step === 2 && saved.decisionShown === true,
    };
  } catch {
    return initialScenario;
  }
}

export function saveOnsiteScenario(scenario: OnsiteScenario) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(scenario));
  } catch {
    // The presenter can still use the walkthrough if storage is unavailable.
  }
}
