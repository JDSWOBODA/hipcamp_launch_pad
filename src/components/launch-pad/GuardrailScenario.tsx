import { useState } from 'react';
import { AlertTriangle, ClipboardCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { reviewChoices } from './reviewChoices';

const metrics = [
  { id: 'reviews', title: 'First-stay recommendations', detail: 'Compare the share of reviewed first stays marked Recommend. Check the full response mix and review participation before interpreting a change.', denominator: 'Completed first stays', threshold: '' },
  { id: 'cancellations', title: 'Host-initiated cancellations', detail: 'Count host-canceled first bookings. Track camper cancellations separately.', numerator: 'Host-canceled first bookings', denominator: 'Confirmed first bookings', threshold: '1' },
  { id: 'refunds', title: 'Refunds', detail: 'Count first bookings with a refund tied to a host or listing issue.', numerator: 'First bookings with a qualifying refund', denominator: 'Confirmed first bookings', threshold: '0.5' },
  { id: 'contacts', title: 'Support contacts', detail: 'Count first bookings with a stay-related contact. Count each booking once.', numerator: 'First bookings with a support contact', denominator: 'Confirmed first bookings', threshold: '2' },
] as const;

const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
const blankArm = { total: '', events: '', recommend: '', mixed: '', notRecommended: '' };
type Arm = typeof blankArm;

function readNumber(raw: string, min: number, max: number, whole = false) {
  if (raw === '') return null;
  const value = Number(raw);
  return Number.isFinite(value) && value >= min && value <= max && (!whole || Number.isSafeInteger(value)) ? value : null;
}

function summarize(arm: Arm, isReview: boolean) {
  const total = readNumber(arm.total, 1, Number.MAX_SAFE_INTEGER, true);
  if (!isReview) {
    const events = readNumber(arm.events, 0, total ?? Number.MAX_SAFE_INTEGER, true);
    return { measure: events !== null && total !== null ? events / total * 100 : null, participation: null, mix: null, exceedsTotal: false };
  }
  const counts = reviewChoices.map(({ id }) => readNumber(arm[id], 0, Number.MAX_SAFE_INTEGER, true));
  const sum = counts.reduce<number>((value, count) => value + (count ?? 0), 0);
  const exceedsTotal = total !== null && sum > total;
  const reviewed = total !== null && !exceedsTotal && counts.every(count => count !== null) ? sum : null;
  const mix = reviewed !== null && reviewed > 0 ? counts.map(count => (count ?? 0) / reviewed * 100) : null;
  return { measure: mix?.[0] ?? null, participation: reviewed !== null && total !== null ? reviewed / total * 100 : null, mix, exceedsTotal };
}

function ScenarioInput({ label, value, update, min = 0, max, whole = false }: { label: string; value: string; update: (value: string) => void; min?: number; max?: number; whole?: boolean }) {
  const invalid = value !== '' && readNumber(value, min, max ?? Number.MAX_SAFE_INTEGER, whole) === null;
  return <label className="block min-w-0 text-sm font-bold">{label}<span className="assumption">Assumption (edit me)</span><Input className="lp-input" type="number" min={min} max={max} step={whole ? 1 : 'any'} value={value} placeholder="Not provided" onChange={event => update(event.target.value)} aria-invalid={invalid || undefined} />{invalid && <span className="field-error">{max === undefined ? `Enter a whole count of at least ${min}.` : `Enter ${whole ? 'a whole number' : 'a value'} from ${min} to ${max}.`}</span>}</label>;
}

function Guardrail({ metric, evidenceReviewed }: { metric: typeof metrics[number]; evidenceReviewed: boolean }) {
  const [control, setControl] = useState(blankArm);
  const [test, setTest] = useState(blankArm);
  const [threshold, setThreshold] = useState<string>(metric.threshold);
  const isReview = metric.id === 'reviews';
  const controlResult = summarize(control, isReview);
  const testResult = summarize(test, isReview);
  const controlValue = controlResult.measure;
  const testValue = testResult.measure;
  const difference = controlValue === null || testValue === null ? null : Number((testValue - controlValue).toFixed(10));
  const tolerance = readNumber(threshold, 0, 100);
  const harm = difference === null ? null : isReview ? -difference : difference;
  const breach = harm !== null && tolerance !== null && harm > 0 && harm >= tolerance;
  const insufficient = difference === null || tolerance === null || !evidenceReviewed;
  const units = 'percentage points';
  const status = insufficient ? 'Not enough evidence' : breach ? 'Stop and investigate' : 'Within tolerance';

  return (
    <section className="rounded-2xl border border-[var(--line)] p-3.5 sm:p-4" aria-labelledby={`guardrail-${metric.id}`}>
      <h4 id={`guardrail-${metric.id}`} className="font-extrabold">{metric.title}</h4>
      <p className="muted mt-1 text-sm">{metric.detail}</p>
      <div className="mt-3 grid min-w-0 gap-3 sm:grid-cols-2">
        {([{ title: 'Control baseline', arm: control, setArm: setControl, result: controlResult }, { title: 'Test result', arm: test, setArm: setTest, result: testResult }]).map(({ title, arm, setArm, result }) => (
          <fieldset key={title} className="min-w-0 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3 pb-3 pt-1">
            <legend className="px-1 text-sm font-extrabold">{title}</legend>
            <div className="grid gap-2 lg:grid-cols-2">
              <ScenarioInput label={metric.denominator} min={1} whole value={arm.total} update={total => setArm(current => ({ ...current, total }))} />
              {metric.id === 'reviews' ? reviewChoices.map(({ id, label }) => <ScenarioInput key={id} label={label} whole value={arm[id]} update={value => setArm(current => ({ ...current, [id]: value }))} />) : <ScenarioInput label={metric.numerator} whole max={readNumber(arm.total, 1, Number.MAX_SAFE_INTEGER, true) ?? undefined} value={arm.events} update={events => setArm(current => ({ ...current, events }))} />}
            </div>
            {isReview ? <div className="mt-2 text-sm">
              {result.exceedsTotal && <p className="field-error" role="status">Review responses cannot exceed completed first stays.</p>}
              <dl className="flex flex-wrap gap-x-3 gap-y-1 font-bold">{reviewChoices.map(({ id, label }, index) => <div key={id}><dt className="inline">{label}: </dt><dd className="inline">{result.mix === null ? 'Not provided' : `${format.format(result.mix[index])}%`}</dd></div>)}</dl>
              <p className="muted mt-1 text-xs">Review participation: {result.participation === null ? 'Not provided' : `${format.format(result.participation)}%`}</p>
            </div> : <p className="mt-2 text-sm font-bold">{result.measure === null ? 'Not provided' : `${format.format(result.measure)}%`}</p>}
          </fieldset>
        ))}
      </div>
      <div className="mt-3 grid items-start gap-3 sm:grid-cols-2">
        <ScenarioInput label={`Stop threshold (${units} ${isReview ? 'lower' : 'higher'})`} max={isReview ? 4 : 100} value={threshold} update={setThreshold} />
        <div className="rounded-xl bg-[var(--sage)] px-3 py-2.5 text-sm" aria-live="polite">
          <p>{isReview ? 'Recommend share, test minus control:' : 'Test minus control:'} <strong>{difference === null ? 'Not provided' : `${difference > 0 ? '+' : ''}${format.format(difference)} ${units}`}</strong></p>
          <p className="mt-1"><span className={`status ${insufficient ? 'status-neutral' : breach ? 'status-warn' : 'status-good'}`}>{status}</span></p>
          {insufficient && breach && <p className="muted mt-1 text-xs">The observed difference reaches the proposed threshold.</p>}
        </div>
      </div>
    </section>
  );
}

function ScaleChecks() {
  const [control, setControl] = useState('');
  const [test, setTest] = useState('');
  const [displacement, setDisplacement] = useState('');
  const baseline = readNumber(control, 0, 100);
  const treatment = readNumber(test, 0, 100);
  const displacedShare = readNumber(displacement, 0, 100);
  return (
    <aside className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-3.5 sm:p-4" aria-labelledby="scale-checks-title">
      <h4 id="scale-checks-title" className="font-extrabold">Before scaling: completion and displacement</h4>
      <p className="muted mt-1 text-sm">Compare the share of eligible listings with a completed first stay after the same follow-up period. Estimate what share of the apparent booking gain came from other listings or later dates.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <ScenarioInput label="Control: completed first stays (%)" max={100} value={control} update={setControl} />
        <ScenarioInput label="Test: completed first stays (%)" max={100} value={test} update={setTest} />
        <ScenarioInput label="Estimated share of gain displaced (%)" max={100} value={displacement} update={setDisplacement} />
      </div>
      <p className="mt-2 text-sm" aria-live="polite"><strong>Completed first-stay difference:</strong> {baseline === null || treatment === null ? 'Not provided' : `${treatment > baseline ? '+' : ''}${format.format(treatment - baseline)} percentage points${treatment <= baseline ? ' · No observed improvement' : ''}`}{displacedShare !== null && displacedShare > 100 / 2 && <span className="mt-1 block font-bold text-[var(--warn)]">Most of the apparent booking gain is estimated to be displaced.</span>}</p>
    </aside>
  );
}

export function GuardrailScenario() {
  const [evidenceReviewed, setEvidenceReviewed] = useState(false);
  return (
    <div className="mt-4 border-t border-[var(--line)] pt-4">
      <h3 className="flex items-center gap-2 font-extrabold"><ClipboardCheck size={18} aria-hidden="true" /> Camper guardrails</h3>
      <p className="muted mt-1 text-sm">Compare gate-passing new listings in the same pilot markets, over the same period: alerts for the test group, no alerts for the holdout. Actual control baseline and test results: Not provided. The brief’s overall booking rate is not the gated baseline.</p>
      <div className="preview-note"><AlertTriangle size={17} className="shrink-0" aria-hidden="true" /><p className="text-sm"><strong>Safety override:</strong> Pause and investigate a credible serious safety incident linked to the pilot without waiting for a rate threshold.</p></div>
      <details className="mt-3 rounded-xl border border-[var(--line)] p-3 sm:p-4">
        <summary className="cursor-pointer font-extrabold text-[var(--green)]">Try a scenario</summary>
        <p className="muted my-3 text-sm">Enter hypothetical results, not Hipcamp data. The prefilled thresholds are proposed pilot tolerances, not benchmarks. This comparison does not test statistical significance.</p>
        <label className="mb-3 flex cursor-pointer items-start gap-2.5 rounded-xl bg-[var(--sage)] p-3 text-sm"><input type="checkbox" checked={evidenceReviewed} onChange={event => setEvidenceReviewed(event.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[var(--green)]" /><span><strong>Evidence reviewed for this scenario</strong><span className="muted block">Confirm both groups have enough observations and follow-up time, and review case severity before interpreting the comparison.</span></span></label>
        <div className="space-y-3">{metrics.map(metric => <Guardrail key={metric.id} metric={metric} evidenceReviewed={evidenceReviewed} />)}<ScaleChecks /></div>
      </details>
    </div>
  );
}
