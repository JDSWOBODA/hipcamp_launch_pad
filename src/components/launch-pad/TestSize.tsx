import { useId } from 'react';
import { Input } from '@/components/ui/input';
import { isPlanningValue, monthOneBooked, planningEstimates, timingAndCostDefaults, treatmentShare } from './assumptions';
import { KeyAssumptions } from './KeyAssumptions';
import { useScenarioDraft } from './useScenarioDraft';

const fields = [
  { id: 'baseline', label: 'Baseline (%)', min: 1, max: 99 },
  { id: 'significance', label: 'Significance (%)', min: 0.1, max: 20 },
  { id: 'power', label: 'Power (%)', min: 50, max: 99 },
] as const;
const defaults = { baseline: String(monthOneBooked), significance: '5', power: '80' };

// Rational approximation of the standard normal quantile for p ≥ 0.5.
function normalQuantile(p: number) {
  if (p === 0.5) return 0;
  const t = Math.sqrt(-2 * Math.log(1 - p));
  return t - (2.515517 + t * (0.802853 + t * 0.010328)) / (1 + t * (1.432788 + t * (0.189269 + t * 0.001308)));
}

export function TestSize({ editor = false }: { editor?: boolean }) {
  const titleId = useId();
  const [inputs, setInputs] = useScenarioDraft('test-size', defaults);
  const [{ reviewLag }] = useScenarioDraft('timing-and-cost', timingAndCostDefaults);
  const valid = fields.every(({ id, min, max }) => Number(inputs[id]) >= min && Number(inputs[id]) <= max);
  const baseline = Number(inputs.baseline) / 100;
  const multiplier = valid ? normalQuantile(1 - Number(inputs.significance) / 200) + normalQuantile(Number(inputs.power) / 100) : null;

  return (
    <section className="surface cohort-card" aria-labelledby={titleId}>
      <div className="calc-head">
        <div>
          <p className="eyebrow listing-kicker">MY PLANNING ESTIMATE · NOT HIPCAMP DATA</p>
          <h2 id={titleId}>Test size</h2>
        </div>
        {!editor && <KeyAssumptions />}
      </div>
      {!editor && <p className="muted mt-1 text-sm">{treatmentShare === 100 - treatmentShare ? 'Two equal groups.' : `${treatmentShare}% assigned to the test group.`} Outcome: first booking within 30 days. The {monthOneBooked}% starting assumption is not a measured baseline for gate-passing listings.</p>}
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {fields.map(({ id, label, min, max }) => {
          const invalid = inputs[id] !== '' && (Number(inputs[id]) < min || Number(inputs[id]) > max);
          const errorId = `${titleId}-${id}-error`;
          return <label key={id} className="text-sm font-bold">{label}<span className="assumption">Planning assumption (edit me)</span><Input className="lp-input" type="number" min={min} max={max} step="any" value={inputs[id]} onChange={event => setInputs({ ...inputs, [id]: event.target.value })} aria-invalid={invalid || undefined} aria-describedby={invalid ? errorId : undefined} />{invalid && <span id={errorId} className="field-error">Enter a value from {min}% to {max}%.</span>}</label>;
        })}
      </div>
      {!editor && <>
        <table className="mt-4 w-full text-left text-sm" aria-label="Approximate detectable booking-rate lift">
          <thead className="bg-[var(--sage)]"><tr><th scope="col" className="rounded-l-lg px-3 py-2">Listings per group</th><th scope="col" className="rounded-r-lg px-3 py-2">Detectable lift</th></tr></thead>
          <tbody aria-live="polite">
            {planningEstimates.map(([size]) => {
              const lift = multiplier === null ? null : multiplier * Math.sqrt(2 * baseline * (1 - baseline) / size);
              return <tr key={size} className="border-b border-[var(--line)]"><th scope="row" className="px-3 py-2 font-bold">{size.toLocaleString('en-US')}</th><td className="px-3 py-2">{lift === null ? 'Enter planning assumptions' : lift > 1 - baseline ? 'Above possible lift' : `About ${Number((lift * 100).toPrecision(1))} points`}</td></tr>;
            })}
          </tbody>
        </table>
        <p className="muted mt-3 text-xs">Rough two-sided normal approximation using baseline variance, rounded to one significant digit. Confirm sizing with Analytics.</p>
        <p className="mt-2 text-sm font-bold">{isPlanningValue(reviewLag) ? `Duration must outlast the assumed review lag (${reviewLag} ${Number(reviewLag) === 1 ? 'day' : 'days'}). Confirm it with Analytics.` : 'Duration must outlast the review lag, which is not provided. Set it with Analytics.'}</p>
      </>}
    </section>
  );
}
