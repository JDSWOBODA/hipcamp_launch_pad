import { useState } from 'react';
import { ChartNoAxesCombined, ClipboardCheck, RotateCcw, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { incentiveOptions } from './incentives';

const brief = { first: 39, third: 54, sixth: 62, unbooked: 38 };
const maxLift = 100 - brief.first;
const incentiveTypes = ['None', ...incentiveOptions.map(({ name }) => name)] as const;
const defaults = { cohort: '1000', incentive: 'Local founding-guest credit' as typeof incentiveTypes[number], cost: '20', value: '120', lift: '10' };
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
  const cohortValid = Number.isSafeInteger(cohort) && cohort > 0;
  const costValid = noIncentive || (inputs.cost !== '' && Number.isFinite(cost) && cost >= 0);
  const valueValid = inputs.value !== '' && Number.isFinite(value) && value >= 0;
  const liftValid = inputs.lift !== '' && Number.isFinite(lift) && lift >= 0 && lift <= maxLift;
  const incremental = cohortValid && liftValid ? cohort * lift / 100 : null;
  const projectedRate = (brief.first + lift) / 100;
  const totalCost = noIncentive ? 0 : cohortValid && costValid && liftValid ? (cohort * projectedRate) * cost : null;
  const perIncremental = incremental !== null && incremental > 0 && totalCost !== null ? totalCost / incremental : null;
  const breakEven = cost === 0 ? 0 : value > cost ? brief.first * cost / (value - cost) : Infinity;
  const breakEvenLabel = !costValid || !valueValid ? 'Not provided' : breakEven > maxLift ? 'Not reachable' : `${number.format(breakEven)} pp`;
  const fieldErrors = { cohort: inputs.cohort !== '' && !cohortValid, cost: !noIncentive && inputs.cost !== '' && !costValid, value: inputs.value !== '' && !valueValid, lift: inputs.lift !== '' && !liftValid };
  return (
    <section className="surface cohort-card" aria-labelledby="calc-title">
      <div className="calc-head"><div className="flex gap-3"><span className="section-icon"><SlidersHorizontal size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">INCENTIVE ECONOMICS</p><h2 id="calc-title">What you’d need to believe</h2><p className="muted mt-1 text-sm">Model a scenario per 1,000 gated listings (editable below). The 30-day reference rate is 39% from the brief, not a measured rate for gated listings.</p></div></div><Button variant="outline" className="lp-button secondary shrink-0" onClick={() => setInputs(defaults)}><RotateCcw size={15} aria-hidden="true" /> Reset</Button></div>
      <div className="calc-layout">
        <div className="calc-fields">
          <label className="type-field">Incentive type<span className="assumption">Assumption (edit me)</span><select className="lp-input" value={inputs.incentive} onChange={(e) => setInputs({ ...inputs, incentive: e.target.value as typeof defaults.incentive })}>{incentiveTypes.map((name) => <option key={name}>{name}</option>)}</select></label>
          {([
            { key: 'cohort', label: 'Gated listings', min: 1, step: 1, error: 'Enter a positive whole number.' },
            { key: 'lift', label: 'Assumed 30-day lift (pp)', min: 0, step: 'any', error: `Enter a lift from 0 to ${maxLift} points (100% − 39%).` },
            { key: 'cost', label: 'Incentive cost per first booking ($)', min: 0, step: 'any', error: 'Enter a nonnegative cost.' },
            { key: 'value', label: 'Value per first booking ($)', min: 0, step: 'any', error: 'Enter a nonnegative value.' },
          ] as const).map(({ key, label, min, step, error }) => <label key={key}>{label}<span className="assumption">Assumption (edit me)</span><Input className="lp-input" type="number" min={min} max={key === 'lift' ? maxLift : undefined} step={step} disabled={key === 'cost' && noIncentive} value={key === 'cost' && noIncentive ? '0' : inputs[key]} onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })} aria-invalid={fieldErrors[key] || undefined} aria-describedby={fieldErrors[key] ? `${key}-error` : undefined} />{fieldErrors[key] && <span id={`${key}-error`} className="field-error">{error}</span>}</label>)}
        </div>
        <div className="model-results" aria-live="polite"><p className="eyebrow mb-2">SCENARIO OUTPUTS · DERIVED</p><dl>
          <div><dt>Additional first bookings</dt><dd>{incremental === null ? 'Not provided' : number.format(incremental)}</dd></div>
          <div><dt>Total incentive cost</dt><dd>{totalCost === null ? 'Not provided' : currency.format(totalCost)}</dd></div>
          <div><dt>Cost per incremental first booking</dt><dd>{perIncremental === null ? incremental === 0 ? 'No incremental bookings' : 'Not provided' : currency.format(perIncremental)}</dd></div>
          <div><dt>Break-even lift</dt><dd>{breakEvenLabel}</dd></div>
        </dl></div>
      </div>
      <details className="math-details" open><summary>Payout scope and formulas</summary><p>For budgeting, assume a payout on every modeled first booking in the treatment cohort, including bookings that would have happened anyway. This is a conservative cost model, not a change to the completed-stay and honest-review rule for the Founding guest credit. Completion and review conversion: Not provided.</p><ul><li>Additional bookings = gated listings × lift as a rate.</li><li>Total cost = gated listings × (39% + lift as a rate) × cost per first booking.</li><li>Cost per additional booking = total cost ÷ additional bookings. At zero additional bookings, the ratio is undefined.</li><li>Break-even lift (points) = 39 × cost ÷ (value − cost), comparing total incentive cost to the value of incremental bookings. With no cost, no lift is required. With a positive cost, break-even is unreachable if value does not exceed cost or the required lift exceeds {maxLift} points (100% − 39%).</li></ul></details>
    </section>
  );
}

function Guardrails() {
  return <section className="surface cohort-card" aria-labelledby="guardrail-title"><div className="flex gap-3"><span className="section-icon"><ShieldCheck size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">CAMPER PROTECTION</p><h2 id="guardrail-title">Camper guardrails</h2><p className="muted mt-1 text-sm">Agree on stop criteria with Hipcamp before testing any boost.</p></div></div><ul className="guardrails">{['First-stay rating', 'Cancellation rate', 'Refund rate', 'Support contact rate'].map(name => <li key={name}><ClipboardCheck size={18} aria-hidden="true" /><div><p className="font-extrabold">{name}</p><p className="muted text-sm">Baseline: not provided</p></div><label><span className="sr-only">Hipcamp stop criterion for {name}</span><span className="assumption">Assumption (edit me)</span><Input className="lp-input" placeholder="Hipcamp to fill" /></label></li>)}</ul></section>;
}

export function Cohort() {
  return <div className="space-y-5"><BriefChart /><Calculator /><Guardrails /></div>;
}
