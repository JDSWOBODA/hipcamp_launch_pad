import { useState } from 'react';
import { ChartNoAxesCombined, Filter, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { incentiveOptions } from './incentives';

const brief = { first: 39, third: 54, sixth: 62, unbooked: 38 };
const maxLift = 100 - brief.first;
const incentiveTypes = ['None', ...incentiveOptions.map(({ name }) => name)] as const;
const defaults = { cohort: '1000', incentive: 'None' as typeof incentiveTypes[number], cost: '20', value: '120', lift: '10', nights: '2', movedShare: '25' };
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 });

function BriefChart() {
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
            <desc id="chart-desc">39% in month 1, 54% by month 3, 62% by month 6.</desc>
            <line x1="45" x2="475" y1="168" y2="168" className="chart-axis" />
            <polyline points={points.map(({ x, y }) => `${x},${y}`).join(' ')} className="chart-line" />
            {points.map(({ month, x, y, share }) => <g key={month}><line x1={x} x2={x} y1={y} y2="168" className="chart-guide" /><circle cx={x} cy={y} r="6" className="chart-point" /><text x={x} y={y - 15} className="chart-value">{share}%</text><text x={x} y="192" className="chart-month">Month {month}</text></g>)}
          </svg>
          <figcaption className="muted px-2 pb-2 text-center text-xs font-bold">2025 first-booking cohort · from the brief</figcaption>
        </figure>
        <div className="chart-callout"><p className="eyebrow">FROM THE BRIEF</p><p className="callout-number">{brief.unbooked}%</p><p className="text-sm font-extrabold">No booking after six months</p><p className="muted mt-1 text-sm">This is the unbooked share at month six, not a point on the curve.</p></div>
      </div>
      <div className="derived-grid">{[
        [`100% − ${brief.first}% = ${maxLift}%`, 'Still unbooked at 30 days'],
        [`${brief.third}% − ${brief.first}% = ${brief.third - brief.first} points`, 'Gained in months 2–3'],
        [`${brief.sixth}% − ${brief.third}% = ${brief.sixth - brief.third} points`, 'Gained in months 4–6'],
      ].map(([formula, label]) => <div key={label}><code>{formula}</code><p>{label}</p></div>)}</div>
      <dl className="evidence-strip"><div><dt>First-review baseline</dt><dd>Not provided</dd></div><div><dt>Review lag</dt><dd>Not provided</dd></div></dl>
    </section>
  );
}

function Calculator() {
  const [inputs, setInputs] = useState(defaults);
  const noIncentive = inputs.incentive === 'None';
  const cohort = Number(inputs.cohort);
  const cost = noIncentive ? 0 : Number(inputs.cost);
  const value = Number(inputs.value);
  const lift = Number(inputs.lift);
  const nights = Number(inputs.nights);
  const movedShare = Number(inputs.movedShare);
  const cohortValid = Number.isSafeInteger(cohort) && cohort > 0;
  const costValid = noIncentive || (inputs.cost !== '' && Number.isFinite(cost) && cost >= 0);
  const valueValid = inputs.value !== '' && Number.isFinite(value) && value >= 0;
  const liftValid = inputs.lift !== '' && Number.isFinite(lift) && lift >= 0 && lift <= maxLift;
  const nightsValid = inputs.nights !== '' && Number.isFinite(nights) && nights >= 1;
  const movedShareValid = inputs.movedShare !== '' && Number.isFinite(movedShare) && movedShare >= 0 && movedShare <= 100;
  const incremental = cohortValid && liftValid ? cohort * lift / 100 : null;
  const netNights = incremental !== null && nightsValid && movedShareValid ? incremental * (1 - movedShare / 100) * nights : null;
  const projectedRate = (brief.first + lift) / 100;
  const totalCost = noIncentive ? 0 : cohortValid && costValid && liftValid ? (cohort * projectedRate) * cost : null;
  const perIncremental = incremental !== null && incremental > 0 && totalCost !== null ? totalCost / incremental : null;
  const breakEven = cost === 0 ? 0 : value > cost ? brief.first * cost / (value - cost) : Infinity;
  const breakEvenLabel = !costValid || !valueValid ? 'Not provided' : breakEven > maxLift ? 'Not reachable' : `${number.format(breakEven)} pp`;
  const fieldErrors = {
    cohort: inputs.cohort !== '' && !cohortValid, cost: !noIncentive && inputs.cost !== '' && !costValid,
    value: inputs.value !== '' && !valueValid, lift: inputs.lift !== '' && !liftValid,
    nights: inputs.nights !== '' && !nightsValid, movedShare: inputs.movedShare !== '' && !movedShareValid,
  };
  return (
    <section className="surface cohort-card" aria-labelledby="calc-title">
      <div className="calc-head"><div className="flex gap-3"><span className="section-icon"><SlidersHorizontal size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">INCENTIVE ECONOMICS & NIGHTS OUTSIDE</p><h2 id="calc-title">What you’d need to believe</h2><p className="muted mt-1 text-sm">My understanding is that the company goal is to double nights outside. All editable inputs are fictional. The fixed 39% reference rate is from the brief, not a measured rate for gate-passing listings. This calculator is independent of the listing’s offer selection.</p></div></div><Button variant="outline" className="lp-button secondary shrink-0" onClick={() => setInputs(defaults)}><RotateCcw size={15} aria-hidden="true" /> Reset</Button></div>
      <div className="gate-note"><div><p className="font-extrabold">Each 1 point of 30-day lift = 10 more first bookings per 1,000 listings.</p><p className="muted mt-0.5 text-xs">Sizing arithmetic: 1 percentage point × 1,000 = 10. The reference cohort size is the editable assumption below.</p></div></div>
      <div className="calc-layout">
        <div className="calc-fields">
          <label className="type-field">Incentive type<span className="assumption">Fictional (edit me)</span><select className="lp-input" value={inputs.incentive} onChange={(e) => setInputs({ ...inputs, incentive: e.target.value as typeof defaults.incentive })}>{incentiveTypes.map((name) => <option key={name} value={name}>{name === 'None' ? 'No incentive' : name}</option>)}</select></label>
          {([
            { key: 'cohort', label: 'Gate-passing listings', min: 1, step: 1, error: 'Enter a positive whole number.' },
            { key: 'lift', label: 'Assumed 30-day lift (pp)', min: 0, step: 'any', error: `Enter a lift from 0 to ${maxLift} points (100% − 39%).` },
            { key: 'cost', label: 'Incentive cost per first booking ($)', min: 0, step: 'any', error: 'Enter a nonnegative cost.' },
            { key: 'value', label: 'Value per first booking ($)', min: 0, step: 'any', error: 'Enter a nonnegative value.' },
            { key: 'nights', label: 'Average nights per stay', min: 1, step: 'any', error: 'Enter at least one night.' },
            { key: 'movedShare', label: 'Added bookings moved from other listings (%)', min: 0, step: 'any', error: 'Enter a share from 0% to 100%.' },
          ] as const).map(({ key, label, min, step, error }) => <label key={key}>{label}<span className="assumption">Fictional (edit me)</span><Input className="lp-input" type="number" min={min} max={key === 'lift' ? maxLift : key === 'movedShare' ? 100 : undefined} step={step} disabled={key === 'cost' && noIncentive} value={key === 'cost' && noIncentive ? '0' : inputs[key]} onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })} aria-invalid={fieldErrors[key] || undefined} aria-describedby={fieldErrors[key] ? `${key}-error` : undefined} />{fieldErrors[key] && <span id={`${key}-error`} className="field-error">{error}</span>}</label>)}
        </div>
        <div className="model-results" aria-live="polite"><p className="eyebrow mb-2">SCENARIO OUTPUTS · DERIVED</p><dl>
          <div><dt>Incremental first bookings</dt><dd>{incremental === null ? 'Not provided' : number.format(incremental)}</dd></div>
          <div><dt>Net nights added (projected)</dt><dd>{netNights === null ? 'Not provided' : number.format(netNights)}</dd></div>
          <div><dt>Total incentive cost</dt><dd>{totalCost === null ? 'Not provided' : currency.format(totalCost)}</dd></div>
          <div><dt>Cost per incremental first booking</dt><dd>{perIncremental === null ? incremental === 0 ? 'No incremental bookings' : 'Not provided' : currency.format(perIncremental)}</dd></div>
          <div><dt>Break-even lift</dt><dd>{breakEvenLabel}</dd></div>
        </dl><p className="muted mt-2 text-xs">Net nights = incremental bookings × (1 − share moved) × average nights per stay. Assumes the net added bookings become stays.</p></div>
      </div>
      <details className="math-details" open><summary>Payout scope and formulas</summary><p>For budgeting, assume a payout on every modeled first booking in the treatment cohort, including bookings that would have happened anyway. This is a conservative cost model, not a change to the completed-stay and honest-review rule for the Founding guest credit. Completion and review conversion: Not provided.</p><ul><li>Additional bookings = gated listings × lift as a rate.</li><li>Total cost = gated listings × (39% + lift as a rate) × cost per first booking.</li><li>Cost per additional booking = total cost ÷ additional bookings. At zero additional bookings, the ratio is undefined.</li><li>Break-even lift (points) = 39 × cost ÷ (value − cost), comparing total incentive cost to the value of incremental bookings. With no cost, no lift is required. With a positive cost, break-even is unreachable if value does not exceed cost or the required lift exceeds {maxLift} points (100% − 39%).</li></ul></details>
    </section>
  );
}

const stages = ['Eligible impressions', 'Listing views', 'Bookings', 'Completed stays', 'Reviews'];

function FunnelSignals() {
  return (
    <section className="surface cohort-card" aria-labelledby="funnel-title">
      <div className="flex gap-3"><span className="section-icon"><Filter size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">DIAGNOSE BEFORE SUBSIDIZING</p><h2 id="funnel-title">The eligible listing funnel</h2><p className="muted mt-1 text-sm">Measure where campers drop off before choosing a lever. Listing views are campers viewing the listing page online.</p></div></div>
      <ol className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">{stages.map(stage => <li key={stage} className="rounded-xl border border-[var(--line)] p-3 text-sm"><p className="font-extrabold">{stage}</p><p className="muted">Baseline: not provided</p></li>)}</ol>
      <aside className="credit-banner"><div><h3>Order of bets</h3><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm"><li>Gate and coaching: help listings pass the readiness checks.</li><li>Match: add fitting ready listings to existing emails and saved-search alerts.</li><li><strong>Incentive — first to cut:</strong> Consider it only if listing views are healthy but bookings are weak. Compare all-in totals and check availability, amenity fit, and trust; test one offer only if price appears to be the barrier.</li></ol></div></aside>
    </section>
  );
}

export function Cohort() {
  return <div className="space-y-5"><BriefChart /><FunnelSignals /><Calculator /></div>;
}
