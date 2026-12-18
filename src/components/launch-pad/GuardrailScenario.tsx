import { useId } from 'react';
import { AlertTriangle, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { pilotInputs, pilotScenarios, type PilotGroup } from './pilotScenarios';
import { reviewChoices } from './reviewChoices';
import { KeyAssumptions } from './KeyAssumptions';
import { useScenarioDraft } from './useScenarioDraft';

const metrics = [
  { id: 'reviews', title: 'First-stay recommendations', detail: 'Compare the Recommend share among reviewed first stays. Check the full response mix and review participation before interpreting a change.', threshold: '' },
  { id: 'cancellations', title: 'Host-initiated cancellations', detail: 'Count host-canceled first bookings. Track camper cancellations separately.', numerator: 'Host-canceled first bookings', threshold: '1' },
  { id: 'refunds', title: 'Refunds', detail: 'Count first bookings with a refund tied to a host or listing issue.', numerator: 'First bookings with a qualifying refund', threshold: '0.5' },
  { id: 'contacts', title: 'Support contacts', detail: 'Count first bookings with a stay-related contact. Count each booking once.', numerator: 'First bookings with a support contact', threshold: '2' },
] as const;

const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
const armTitles = { control: 'Holdout group', test: 'Test group' } as const;
const armIds = ['control', 'test'] as const;
type ArmId = typeof armIds[number];
type PilotDraft = Record<ArmId, PilotGroup>;
type UpdateArm = (arm: ArmId, field: keyof PilotGroup, value: string) => void;
type MetricId = typeof metrics[number]['id'];

const initialSample = pilotScenarios.find(({ id }) => id === 'weak-conversion');
const defaults = {
  sampleId: initialSample?.id ?? '',
  arms: { control: pilotInputs(initialSample?.control), test: pilotInputs(initialSample?.test) },
  thresholds: Object.fromEntries(metrics.map(({ id, threshold }) => [id, threshold])) as Record<MetricId, string>,
  displacement: '',
  evidenceReviewed: false,
};

function readNumber(raw: string, min: number, max: number, whole = false) {
  if (raw === '') return null;
  const value = Number(raw);
  return Number.isFinite(value) && value >= min && value <= max && (!whole || Number.isSafeInteger(value)) ? value : null;
}

function count(raw: string, max = Number.MAX_SAFE_INTEGER) {
  return readNumber(raw, 0, max, true);
}

function funnelCounts(arm: PilotGroup) {
  const eligible = readNumber(arm.eligible, 1, Number.MAX_SAFE_INTEGER, true);
  const listingViews = count(arm.listingViews, eligible ?? undefined);
  const bookings = count(arm.bookings, eligible ?? undefined);
  const completed = arm.bookings !== '' && bookings === null ? null : count(arm.completed, bookings ?? eligible ?? undefined);
  return { eligible, listingViews, bookings, completed };
}

function rate(numerator: number | null, denominator: number | null) {
  return numerator !== null && denominator !== null && denominator > 0 ? numerator / denominator * 100 : null;
}

function delta(control: number | null, test: number | null) {
  return control === null || test === null ? null : Number((test - control).toFixed(10));
}

function differenceLabel(value: number | null) {
  return value === null ? 'Not provided' : `${value > 0 ? '+' : ''}${format.format(value)} percentage points`;
}

function percentage(value: number | null) {
  return value === null ? 'Not provided' : `${format.format(value)}%`;
}

function ScenarioInput({ label, value, update, min = 0, max, whole = false }: { label: string; value: string; update: (value: string) => void; min?: number; max?: number; whole?: boolean }) {
  const invalid = value !== '' && readNumber(value, min, max ?? Number.MAX_SAFE_INTEGER, whole) === null;
  return (
    <label className="block min-w-0 text-sm font-bold">
      <span className="block">{label}</span>
      <span className="block min-w-0">
        <span className="assumption">Assumption (edit me)</span>
        <Input className="lp-input" type="number" min={min} max={max} step={whole ? 1 : 'any'} value={value} placeholder="Not provided" onChange={event => update(event.target.value)} aria-invalid={invalid || undefined} />
        {invalid && <span className="field-error">{max === undefined ? `Enter a whole count of at least ${min}.` : `Enter ${whole ? 'a whole number' : 'a value'} from ${min} to ${max}.`}</span>}
      </span>
    </label>
  );
}

const funnelSteps = [
  { id: 'listingViews', label: 'Listings with a listing view from an interested camper' },
  { id: 'bookings', label: 'Listings with a first booking within 30 days' },
  { id: 'completed', label: 'Listings with a completed first stay' },
] as const;

function PilotFunnel({ arms, update }: { arms: PilotDraft; update: UpdateArm }) {
  const titleId = useId();
  const counts = { control: funnelCounts(arms.control), test: funnelCounts(arms.test) };
  return (
    <section className="rounded-2xl border border-[var(--line)] p-4 sm:p-5" aria-labelledby={titleId}>
      <h4 id={titleId} className="font-extrabold">Pilot funnel</h4>
      <p className="muted mt-2 text-sm leading-relaxed">A listing view is a camper viewing the listing page online. Count each gate-passing listing once per outcome and use the same follow-up period for both groups. Rates use the gate-passing listing count.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {armIds.map(id => {
          const arm = arms[id];
          const { eligible, bookings } = counts[id];
          return <fieldset key={id} className="min-w-0 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
            <legend className="sr-only">{armTitles[id]}</legend>
            <p aria-hidden="true" className="mb-4 border-b border-[var(--line)] pb-2 text-sm font-extrabold">{armTitles[id]}</p>
            <div className="grid gap-x-4 gap-y-4 xl:grid-cols-2 xl:[&>label]:row-span-2 xl:[&>label]:grid xl:[&>label]:grid-rows-subgrid xl:[&>label]:gap-y-0">
              <ScenarioInput label="Gate-passing listings" value={arm.eligible} update={value => update(id, 'eligible', value)} min={1} whole />
              {funnelSteps.map(({ id: field, label }) => <ScenarioInput key={field} label={label} value={arm[field]} update={value => update(id, field, value)} max={(field === 'completed' ? bookings ?? eligible : eligible) ?? undefined} whole />)}
            </div>
          </fieldset>;
        })}
      </div>
      <dl className="mt-4 grid gap-4 md:grid-cols-3 md:gap-y-2" aria-live="polite">
        {funnelSteps.map(({ id, label }) => {
          const controlRate = rate(counts.control[id], counts.control.eligible);
          const testRate = rate(counts.test[id], counts.test.eligible);
          return <div key={id} className="grid min-w-0 gap-y-2 rounded-xl bg-[var(--sage)] p-4 text-sm md:row-span-3 md:grid-rows-subgrid">
            <dt className="font-extrabold">{label}</dt>
            <dd className="muted"><span className="block">Holdout group: {percentage(controlRate)}</span><span className="block">Test group: {percentage(testRate)}</span></dd>
            <dd>Difference: <strong>{differenceLabel(delta(controlRate, testRate))}</strong></dd>
          </div>;
        })}
      </dl>
    </section>
  );
}

function Guardrail({ metric, arms, update, evidenceReviewed, threshold, setThreshold }: { metric: typeof metrics[number]; arms: PilotDraft; update: UpdateArm; evidenceReviewed: boolean; threshold: string; setThreshold: (value: string) => void }) {
  const titleId = useId();
  const isReview = metric.id === 'reviews';
  const results = armIds.map(id => {
    const arm = arms[id];
    const { bookings, completed } = funnelCounts(arm);
    if (metric.id !== 'reviews') {
      const events = count(arm[metric.id], bookings ?? undefined);
      const blocker = !bookings ? 'Enter a valid, positive first-booking count in the pilot funnel.' : events === null ? `Enter a whole number for “${metric.numerator}” from zero through the first-booking count.` : null;
      return { denominator: bookings, measure: rate(events, bookings), participation: null, mix: null, exceedsTotal: false, blocker };
    }
    const counts = reviewChoices.map(({ id }) => count(arm[id]));
    const sum = counts.reduce<number>((value, entry) => value + (entry ?? 0), 0);
    const exceedsTotal = completed !== null && sum > completed;
    const reviewed = completed !== null && !exceedsTotal && counts.every(entry => entry !== null) ? sum : null;
    const mix = reviewed !== null && reviewed > 0 ? counts.map(entry => rate(entry, reviewed)) : null;
    const blocker = !completed ? 'Enter a valid, positive completed first-stay count in the pilot funnel.'
      : exceedsTotal ? 'Keep total review responses at or below the completed first-stay count.'
      : reviewed === null ? 'Enter a whole number for each of the three review responses. Use zero if there were none in a category.'
      : reviewed === 0 ? 'At least one review response is needed to calculate the Recommend share.' : null;
    return { denominator: completed, measure: mix?.[0] ?? null, participation: rate(reviewed, completed), mix, exceedsTotal, blocker };
  });
  const difference = delta(results[0].measure, results[1].measure);
  const tolerance = readNumber(threshold, 0, 100);
  const harm = difference === null ? null : isReview ? -difference : difference;
  const breach = harm !== null && tolerance !== null && harm > 0 && harm >= tolerance;
  const blockers = results.flatMap(({ blocker }, index) => blocker ? [`${armTitles[armIds[index]]}: ${blocker}`] : []);
  if (tolerance === null) blockers.push('Enter a stop threshold from 0 to 100 percentage points.');
  if (!evidenceReviewed) blockers.push('Check “Evidence reviewed for this scenario” above after confirming both groups have enough observations and follow-up.');
  const insufficient = blockers.length > 0;
  const status = insufficient ? 'Not enough evidence' : breach ? 'Stop and investigate' : 'Within tolerance';

  return (
    <section className="rounded-2xl border border-[var(--line)] p-4 sm:p-5" aria-labelledby={titleId}>
      <h4 id={titleId} className="font-extrabold">{metric.title}</h4>
      <p className="muted mt-2 text-sm leading-relaxed">{metric.detail}</p>
      <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2">
        {armIds.map((id, index) => {
          const result = results[index];
          const arm = arms[id];
          return <fieldset key={id} className="min-w-0 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
            <legend className="sr-only">{armTitles[id]}</legend>
            <p aria-hidden="true" className="mb-3 border-b border-[var(--line)] pb-2 text-sm font-extrabold">{armTitles[id]}</p>
            <p className="muted mb-3 text-xs">{isReview ? 'Completed first stays' : 'Confirmed first bookings'}: {result.denominator === null ? 'Not provided' : format.format(result.denominator)} · from the pilot funnel</p>
            <div className={isReview ? 'grid gap-4 xl:grid-cols-2' : 'grid gap-4'}>
              {metric.id === 'reviews' ? reviewChoices.map(({ id: choice, label }) => <ScenarioInput key={choice} label={label} whole value={arm[choice]} update={value => update(id, choice, value)} />) : <ScenarioInput label={metric.numerator} whole max={result.denominator ?? undefined} value={arm[metric.id]} update={value => update(id, metric.id, value)} />}
            </div>
            {isReview ? <div className="mt-4 border-t border-[var(--line)] pt-4 text-sm">
              {result.exceedsTotal && <p className="field-error mb-2" role="status">Review responses cannot exceed completed first stays.</p>}
              <dl className="space-y-2">
                {reviewChoices.map(({ id: choice, label }, index) => (
                  <div key={choice} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-lg bg-[var(--sage)] px-3 py-2">
                    <dt className="font-bold">{label}</dt>
                    <dd className="font-extrabold tabular-nums">{percentage(result.mix?.[index] ?? null)}</dd>
                  </div>
                ))}
              </dl>
              <p className="muted mt-3 text-xs">Review participation: {percentage(result.participation)}</p>
            </div> : <p className="mt-2 text-sm font-bold">{percentage(result.measure)}</p>}
          </fieldset>;
        })}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:items-end">
        <ScenarioInput label={`Stop threshold (percentage points ${isReview ? 'lower' : 'higher'})`} max={100} value={threshold} update={setThreshold} />
        <div className="rounded-xl bg-[var(--sage)] px-3 py-2.5 text-sm" aria-live="polite">
          <p>{isReview ? 'Recommend share, test group minus holdout group:' : 'Test group minus holdout group:'} <strong>{differenceLabel(difference)}</strong></p>
          <p className="mt-1"><span className={`status ${insufficient ? 'status-neutral' : breach ? 'status-warn' : 'status-good'}`}>{status}</span></p>
          {insufficient && breach && <p className="muted mt-1 text-xs">The observed difference reaches the proposed threshold.</p>}
        </div>
      </div>
      {insufficient && <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3 py-2.5 text-sm">
        <p className="font-extrabold">What’s needed to evaluate this guardrail</p>
        <ul className="mt-1 list-disc space-y-1 pl-5">{blockers.map(blocker => <li key={blocker}>{blocker}</li>)}</ul>
      </div>}
    </section>
  );
}

function ScaleChecks({ arms, displacement, setDisplacement }: { arms: PilotDraft; displacement: string; setDisplacement: (value: string) => void }) {
  const titleId = useId();
  const control = funnelCounts(arms.control);
  const test = funnelCounts(arms.test);
  const completedLift = delta(rate(control.completed, control.eligible), rate(test.completed, test.eligible));
  const displacedShare = readNumber(displacement, 0, 100);
  return (
    <aside className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-3.5 sm:p-4" aria-labelledby={titleId}>
      <h4 id={titleId} className="font-extrabold">Before scaling: completion and displacement</h4>
      <p className="muted mt-1 text-sm">Estimate what share of the apparent booking gain came from other listings or later dates. The presets don’t assume a value for displacement.</p>
      <div className="mt-3 max-w-xs"><ScenarioInput label="Estimated share of gain displaced (%)" max={100} value={displacement} update={setDisplacement} /></div>
      <p className="mt-2 text-sm" aria-live="polite"><strong>Completed first-stay difference:</strong> {differenceLabel(completedLift)}{completedLift !== null && completedLift <= 0 && ' · No observed improvement'}{displacedShare !== null && displacedShare > 100 / 2 && <span className="mt-1 block font-bold text-[var(--warn)]">Most of the apparent booking gain is estimated to be displaced.</span>}</p>
    </aside>
  );
}

export function GuardrailScenario({ editor = false }: { editor?: boolean }) {
  const [{ evidenceReviewed, sampleId, arms, displacement, thresholds }, setDraft] = useScenarioDraft('guardrails', defaults);
  const sample = pilotScenarios.find(scenario => scenario.id === sampleId);

  function loadSample(id: string) {
    const selected = pilotScenarios.find(scenario => scenario.id === id);
    setDraft(current => ({
      ...current, sampleId: id, arms: { control: pilotInputs(selected?.control), test: pilotInputs(selected?.test) },
      displacement: '', evidenceReviewed: false,
    }));
  }

  const updateArm: UpdateArm = (arm, field, value) => {
    setDraft(current => ({ ...current, evidenceReviewed: false, arms: { ...current.arms, [arm]: { ...current.arms[arm], [field]: value } } }));
  };

  const fields = <>
    <p className="muted my-3 text-sm">Enter hypothetical results, not Hipcamp data. The prefilled thresholds are proposed pilot tolerances, not benchmarks. This comparison does not test statistical significance.</p>
    <div className="mb-3 rounded-xl border border-[var(--line)] p-3">
      <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <label className="block min-w-0 text-sm font-extrabold">Load sample scenario<select className="lp-input mt-1 block" value={sampleId} onChange={event => loadSample(event.target.value)}><option value="">Manual entry</option>{pilotScenarios.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}</select></label>
        <Button variant="outline" className="lp-button secondary !h-10 !py-0 justify-self-start" onClick={() => loadSample('')}>Clear sample</Button>
      </div>
      <p className="muted mt-2 text-sm" aria-live="polite">{sample ? <><strong>Fictional sample · Assumption (edit me).</strong> Preset takeaway: {sample.takeaway}</> : 'Presets replace the hypothetical counts, not the actual baseline or your stop thresholds.'}</p>
    </div>
    <div className="space-y-3">
      <PilotFunnel arms={arms} update={updateArm} />
      <div className="rounded-xl bg-[var(--sage)] p-3 text-sm">
        <label className="flex cursor-pointer items-start gap-2.5"><input type="checkbox" checked={evidenceReviewed} onChange={event => setDraft({ evidenceReviewed: event.target.checked, sampleId, arms, displacement, thresholds })} className="mt-0.5 size-4 shrink-0 accent-[var(--green)]" /><span><strong>Evidence reviewed for this scenario</strong><span className="muted mt-1 block">Confirm both groups have enough observations and follow-up time, and review case severity. The prototype does not set a minimum sample size. Loading a sample or editing counts clears this checkbox.</span></span></label>
        <p className="mt-2 pl-[1.625rem]">Once the counts, threshold, and review are in place, a drop in recommendations or a rise in cancellations, refunds, or support contacts that meets or exceeds its threshold triggers <strong>Stop and investigate</strong>. Otherwise the result is <strong>Within tolerance</strong>.</p>
      </div>
      {metrics.map(metric => <Guardrail key={metric.id} metric={metric} arms={arms} update={updateArm} evidenceReviewed={evidenceReviewed} threshold={thresholds[metric.id]} setThreshold={value => setDraft(current => ({ ...current, thresholds: { ...current.thresholds, [metric.id]: value } }))} />)}
      <ScaleChecks arms={arms} displacement={displacement} setDisplacement={value => setDraft(current => ({ ...current, displacement: value }))} />
    </div>
  </>;

  if (editor) return <section className="surface cohort-card"><h2>Try a scenario</h2>{fields}</section>;

  return (
    <div className="mt-4 border-t border-[var(--line)] pt-4">
      <h3 className="flex items-center gap-2 font-extrabold"><ClipboardCheck size={18} aria-hidden="true" /> Camper guardrails</h3>
      <p className="muted mt-1 text-sm">Compare gate-passing new listings over the same period: the match addition in existing alerts for the test group, and the current experience for the holdout group. Actual holdout baseline and test results: Not provided. The brief’s overall booking rate is not the gate-passing baseline.</p>
      <div className="preview-note"><AlertTriangle size={17} className="shrink-0" aria-hidden="true" /><p className="text-sm"><strong>Safety override:</strong> Pause and investigate a credible serious safety incident linked to the pilot without waiting for a rate threshold.</p></div>
      <details className="mt-3 rounded-xl bg-[var(--sand)] px-3 py-3 text-[var(--forest)] sm:px-5 open:pb-4 sm:open:pb-5 [&_.muted]:text-[var(--forest)]">
        <summary className="cursor-pointer font-extrabold">Try a scenario</summary>
        <div className="mt-3 border-t border-[var(--forest)]/20 pt-3 sm:mt-4 sm:pt-4">
          <div className="flex justify-end"><KeyAssumptions /></div>
          {fields}
        </div>
      </details>
    </div>
  );
}
