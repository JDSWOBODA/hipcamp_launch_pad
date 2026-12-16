export const incentiveOptions = [
  { name: 'Discount to high-intent campers', description: 'Offer an introductory rate to campers already considering a stay nearby.', camperTitle: 'Introductory rate', camperDescription: 'This listing is previewing an introductory rate for eligible campers. Discount amount: Not provided.' },
  { name: 'Local founding-guest credit', description: 'Test a proposed credit for completing a stay and leaving an honest review, regardless of sentiment. This is separate from existing first-guest recognition.', camperTitle: 'Proposed founding guest credit', camperDescription: 'Available in this prototype for an eligible completed stay and honest review. Credit amount: Not provided.' },
  { name: 'Gear-sponsored night', description: 'Have an outdoor gear partner help cover the cost of a first stay.', camperTitle: 'Gear-sponsored night', camperDescription: 'An outdoor gear partner would help cover an eligible first stay. Sponsor and amount: Not provided.' },
] as const;

export type ListingIncentive = typeof incentiveOptions[number]['name'] | 'None';
