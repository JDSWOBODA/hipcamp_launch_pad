import { useId } from 'react';
import { ChartNoAxesCombined, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { incentiveOptions } from './incentives';
import { MarketFunnel, type marketScenarios } from './MarketFunnel';
import { calculatorDefaults, defaultIncentive, isPlanningValue, monthOneBooked, monthOneUnbooked, monthThreeBooked, monthSixUnbooked, timingAndCostDefaults } from './assumptions';
import { KeyAssumptions } from './KeyAssumptions';
import { useScenarioDraft } from './useScenarioDraft';

const brief = { first: monthOneBooked, third: monthThreeBooked, sixth: 100 - monthSixUnbooked, unbooked: monthSixUnbooked };
const incentiveTypes = [defaultIncentive, ...incentiveOptions.map(({ name }) => name)] as const;
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 });

function BriefChart() {
  const [{ reviewLag }] = useScenarioDraft('timing-and-cost', timingAndCostDefaults);
  const points = [
    { month: 1, x: 45, share: brief.first },
    { month: 3, x: 217, share: brief.third },
    { month: 6, x: 475, share: brief.sixth },
  ].map(point => ({ ...point, y: 168 - point.share * 1.65 }));
  return (
    <section className="surface cohort-card" aria-labelledby="cohort-title">
      <div className="flex gap-3"><span className="section-icon"><ChartNoAxesCombined size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">2025 LISTINGS · FROM THE BRIEF</p><h2 id="cohort-title">The first month is the biggest hurdle</h2><p className="muted mt-1 text-sm">Cumulative share of new listings with a first booking.</p></div></div>
      <div className="chart-layout">
        <figure className="cohort-figure">
          <svg viewBox="0 0 520 200" role="img" aria-labelledby="chart-title chart-desc">
            <title id="chart-title">Cumulative first bookings, from the brief</title>
            <desc id="chart-desc">{brief.first}% in month 1, {brief.third}% by month 3, {brief.sixth}% by month 6.</desc>
            <line x1="45" x2="475" y1="168" y2="168" className="chart-axis" />
            <polyline points={points.map(({ x, y }) => `${x},${y}`).join(' ')} className="chart-line" />
            {points.map(({ month, x, y, share }) => <g key={month}><line x1={x} x2={x} y1={y} y2="168" className="chart-guide" /><circle cx={x} cy={y} r="6" className="chart-point" /><text x={x} y={y - 15} className="chart-value">{share}%</text><text x={x} y="192" className="chart-month">Month {month}</text></g>)}
          </svg>
          <figcaption className="muted px-2 pb-2 text-center text-xs font-bold">2025 first-booking cohort · from the brief</figcaption>
        </figure>
        <div className="chart-callout"><p className="eyebrow">FROM THE BRIEF</p><p className="callout-number">{brief.unbooked}%</p><p className="text-sm font-extrabold">No booking after six months</p><p className="muted mt-1 text-sm">This is the unbooked share at month six, not a point on the curve.</p></div>
      </div>
      <div className="derived-grid">{[
        [`100% − ${brief.first}% = ${monthOneUnbooked}%`, 'Still unbooked at 30 days'],
        [`${brief.third}% − ${brief.first}% = ${brief.third - brief.first} points`, 'Gained in months 2–3'],
        [`${brief.sixth}% − ${brief.third}% = ${brief.sixth - brief.third} points`, 'Gained in months 4–6'],
      ].map(([formula, label]) => <div key={label}><code>{formula}</code><p>{label}</p></div>)}</div>
      <dl className="evidence-strip"><div><dt>Review milestone</dt><dd>One honest review after a completed stay</dd></div><div><dt>Review lag</dt><dd>{isPlanningValue(reviewLag) ? `${reviewLag} ${Number(reviewLag) === 1 ? 'day' : 'days'} (assumed)` : 'Not provided'}</dd></div></dl>
    </section>
  );
}

type MarketScenario = typeof marketScenarios[number];

export function Calculator({ scenario, editor = false }: { scenario: MarketScenario; editor?: boolean }) {
  const titleId = useId();
  const bookingBaseline = scenario.booked / scenario.eligible * 100;
  const baselineLabel = number.format(bookingBaseline);
  const maxLift = 100 - bookingBaseline;
  const defaults = calculatorDefaults(scenario.eligible);
  const [inputs, setInputs] = useScenarioDraft(`calculator:${scenario.id}`, defaults);
  const noIncentive = inputs.incentive === 'None';
  const cohort = Number(inputs.cohort);
  const value = Number(inputs.value);
  const lift = Number(inputs.lift);
  const nights = Number(inputs.nights);
  const movedShare = Number(inputs.movedShare);
  const cohortValid = Number.isSafeInteger(cohort) && cohort > 0;
  const percentValid = isPlanningValue(inputs.costPercent, 100);
  const valueValid = isPlanningValue(inputs.value);
  const cost = noIncentive ? 0 : percentValid && valueValid ? value * (Number(inputs.costPercent) / 100) : null;
  const liftValid = inputs.lift !== '' && Number.isFinite(lift) && lift >= 0 && lift <= maxLift;
  const nightsValid = inputs.nights !== '' && Number.isFinite(nights) && nights >= 1;
  const movedShareValid = inputs.movedShare !== '' && Number.isFinite(movedShare) && movedShare >= 0 && movedShare <= 100;
  const incremental = cohortValid && liftValid ? cohort * lift / 100 : null;
  const netNights = incremental !== null && nightsValid && movedShareValid ? incremental * (1 - movedShare / 100) * nights : null;
  const projectedRate = (bookingBaseline + lift) / 100;
  const totalCost = noIncentive ? 0 : cost !== null && cohortValid && liftValid ? (cohort * projectedRate) * cost : null;
  const perIncremental = incremental !== null && incremental > 0 && totalCost !== null ? totalCost / incremental : null;
  const breakEven = cost === null || !valueValid ? null : cost === 0 ? 0 : value > cost ? bookingBaseline * cost / (value - cost) : Infinity;
  const breakEvenLabel = breakEven === null ? 'Not provided' : breakEven > maxLift ? 'Not reachable' : `${number.format(breakEven)} pp`;
  const fieldErrors = {
    cohort: inputs.cohort !== '' && !cohortValid, costPercent: !noIncentive && inputs.costPercent !== '' && !percentValid,
    value: inputs.value !== '' && !valueValid, lift: inputs.lift !== '' && !liftValid,
    nights: inputs.nights !== '' && !nightsValid, movedShare: inputs.movedShare !== '' && !movedShareValid,
  };
  return (
    <section className="surface cohort-card" aria-labelledby={titleId}>
      <div className="calc-head"><div className="flex gap-3"><span className="section-icon"><SlidersHorizontal size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">INCENTIVE ECONOMICS & NIGHTS OUTSIDE</p><h2 id={titleId}>{editor ? `${scenario.name} calculator inputs` : 'What you’d need to believe'}</h2>{!editor && <p className="muted mt-1 text-sm">My understanding is that the company goal is to double nights outside. The calculator models the selected scenario, not measured Hipcamp results, and is independent of the listing’s offer selection.</p>}</div></div><div className="flex flex-wrap gap-2"><Button variant="outline" className="lp-button secondary shrink-0" onClick={() => setInputs(defaults)}><RotateCcw size={15} aria-hidden="true" /> Reset</Button>{!editor && <KeyAssumptions />}</div></div>
      {!editor && <div className="gate-note"><div><p className="font-extrabold">{scenario.name} · {baselineLabel}% illustrative 30-day booking baseline</p><p className="muted mt-0.5 text-xs">{cohortValid ? `A 1-point lift projects ${number.format(cohort / 100)} additional first bookings at this cohort size.` : 'Enter a cohort size to estimate bookings per point of lift.'} Editing cohort size here does not change the funnel above.</p></div></div>}
      <div className={editor ? 'mt-3' : 'calc-layout'}>
        <div className="calc-fields">
          <label className="type-field">Incentive type<span className="assumption">Fictional (edit me)</span><select className="lp-input" value={inputs.incentive} onChange={(e) => setInputs({ ...inputs, incentive: e.target.value as typeof defaults.incentive })}>{incentiveTypes.map((name) => <option key={name} value={name}>{name === 'None' ? 'No incentive' : name}</option>)}</select></label>
          {([
            { key: 'cohort', label: 'Gate-passing listings', min: 1, max: undefined, step: 1, error: 'Enter a positive whole number.' },
            { key: 'lift', label: 'Assumed 30-day lift (pp)', min: 0, max: maxLift, step: 'any', error: `Enter a lift from 0 to ${number.format(maxLift)} points (100% − ${baselineLabel}%).` },
            { key: 'costPercent', label: 'Incentive cost per first booking (%)', min: 0, max: 100, step: 'any', error: 'Enter a percentage from 0 to 100.' },
            { key: 'value', label: 'Value per first booking ($)', min: 0, max: undefined, step: 'any', error: 'Enter a nonnegative value.' },
            { key: 'nights', label: 'Average nights per stay', min: 1, max: undefined, step: 'any', error: 'Enter at least one night.' },
            { key: 'movedShare', label: 'Added bookings moved from other listings (%)', min: 0, max: 100, step: 'any', error: 'Enter a share from 0% to 100%.' },
          ] as const).map(({ key, label, min, max, step, error }) => <label key={key}>{label}<span className="assumption">Fictional (edit me)</span><Input className="lp-input" type="number" min={min} max={max} step={step} disabled={key === 'costPercent' && noIncentive} value={key === 'costPercent' && noIncentive ? '0' : inputs[key]} onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })} aria-invalid={fieldErrors[key] || undefined} aria-describedby={fieldErrors[key] ? `${titleId}-${key}-error` : undefined} />{fieldErrors[key] && <span id={`${titleId}-${key}-error`} className="field-error">{error}</span>}</label>)}
        </div>
        {!editor && <div className="model-results" aria-live="polite"><p className="eyebrow mb-2">SCENARIO OUTPUTS · DERIVED</p>
          {inputs.incentive === 'Discount to high-intent campers' && <p className="mb-3 text-xs italic leading-relaxed text-white">Peer programs (e.g. Airbnb's new listing promotion) are host-funded and opt-in. One working paper (Dendorfer and Seibel, 2024) finds discounting only new listings adds little. Test price later, after the screener.</p>}
          <dl>
          <div><dt>Incremental first bookings</dt><dd>{incremental === null ? 'Not provided' : number.format(incremental)}</dd></div>
          <div><dt>Net nights added (projected)</dt><dd>{netNights === null ? 'Not provided' : number.format(netNights)}</dd></div>
          <div><dt>Incentive cost per first booking</dt><dd>{cost === null ? 'Not provided' : currency.format(cost)}</dd></div>
          <div><dt>Total incentive cost</dt><dd>{totalCost === null ? 'Not provided' : currency.format(totalCost)}</dd></div>
          <div><dt>Cost per incremental first booking</dt><dd>{perIncremental === null ? incremental === 0 ? 'No incremental bookings' : 'Not provided' : currency.format(perIncremental)}</dd></div>
          <div><dt>Break-even lift</dt><dd>{breakEvenLabel}</dd></div>
        </dl><p className="mt-2 text-xs leading-relaxed text-white">Net nights = incremental bookings × (1 − share moved) × average nights per stay. Assumes the net added bookings become stays.</p></div>}
      </div>
      {!editor && <details className="math-details" open><summary>Payout scope and formulas</summary><p>For budgeting, assume a payout on every modeled first booking, including bookings that would have happened anyway. This is not a change to the completed-stay and honest-review rule for the founding-guest credit.</p><ul><li>Incentive cost per first booking = value per first booking × incentive percentage as a rate.</li><li>Additional bookings = gate-passing listings × lift as a rate.</li><li>Total cost = gate-passing listings × (scenario booking baseline + lift as a rate) × cost per first booking.</li><li>Cost per additional booking = total cost ÷ additional bookings. At zero additional bookings, the ratio is undefined.</li><li>Break-even lift (points) = baseline in percentage points × cost ÷ (value − cost). With no cost, no lift is required. With a positive cost, break-even is unreachable if value does not exceed cost or the required lift exceeds {number.format(maxLift)} points (100% − {baselineLabel}%).</li></ul></details>}
    </section>
  );
}

export function Cohort({ scenario, select }: { scenario: MarketScenario; select: (scenario: MarketScenario) => void }) {
  return <div className="space-y-5"><BriefChart /><MarketFunnel scenario={scenario} select={select} /><Calculator scenario={scenario} /></div>;
}
