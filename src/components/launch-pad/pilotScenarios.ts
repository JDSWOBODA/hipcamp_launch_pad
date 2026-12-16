export const blankPilotGroup = {
  eligible: '', listingViews: '', bookings: '', completed: '', recommend: '', mixed: '', notRecommended: '', cancellations: '', refunds: '', contacts: '',
};

export type PilotGroup = typeof blankPilotGroup;
type PilotCounts = Partial<Record<keyof PilotGroup, number>>;

const control: PilotCounts = {
  eligible: 100, bookings: 40, completed: 32, recommend: 20, mixed: 3, notRecommended: 1, cancellations: 1, refunds: 1, contacts: 2,
};

export const pilotScenarios = [
  {
    id: 'completed-stays',
    title: 'More completed stays',
    takeaway: 'First bookings and completed stays rise together, with a similar recommendation mix. Keep testing; maturity and displacement still matter.',
    control,
    test: { eligible: 100, bookings: 50, completed: 42, recommend: 27, mixed: 4, notRecommended: 1, cancellations: 1, refunds: 1, contacts: 2 },
  },
  {
    id: 'booking-lift-only',
    title: 'Booking lift only',
    takeaway: 'The same booking lift yields no additional completed stays and worse camper outcomes. Stop and diagnose rather than adding a discount.',
    control,
    test: { eligible: 100, bookings: 50, completed: 32, recommend: 17, mixed: 5, notRecommended: 2, cancellations: 4, refunds: 3, contacts: 6 },
  },
  {
    id: 'weak-conversion',
    title: 'Healthy listing views, weak booking conversion',
    takeaway: 'More listings get at least one listing view, but first bookings don’t rise. Compare all-in prices for similar stays and check availability, amenity fit, and trust signals. Test one incentive only if price looks like the barrier.',
    control: { ...control, listingViews: 72 },
    test: { ...control, listingViews: 90 },
  },
] satisfies { id: string; title: string; takeaway: string; control: PilotCounts; test: PilotCounts }[];

export function pilotInputs(counts?: PilotCounts): PilotGroup {
  const inputs = { ...blankPilotGroup };
  for (const key of Object.keys(inputs) as (keyof PilotGroup)[]) {
    const count = counts?.[key];
    if (count !== undefined) inputs[key] = String(count);
  }
  return inputs;
}
