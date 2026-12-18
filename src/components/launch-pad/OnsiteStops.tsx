import { BellRing, Camera, Check, CircleAlert, MapPin, ShieldCheck, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { fernHollowAmenities } from './fernHollowAmenities';
import { OnsiteCoach } from './OnsiteCoach';
import { guardrails, type OnsiteScenario } from './onsiteScenario';
import { listingPhotoMinimum, recommendedPhotoMinimum, recommendedPhotoRange } from './photoReadiness';

type StopProps = { scenario: OnsiteScenario; patch: (changes: Partial<OnsiteScenario>) => void };
const panel = 'surface p-4 sm:p-5';

export function HostStop({ scenario, ready, patch }: StopProps & { ready: boolean }) {
  const checks = [
    { title: 'Listing photos', icon: Camera, fixed: scenario.photosFixed, detail: scenario.photosFixed ? `${recommendedPhotoMinimum} photos uploaded, within Hipcamp’s recommended range of ${recommendedPhotoRange}. The readiness photo check passes.` : `${listingPhotoMinimum} photos uploaded, enough to create a listing. Hipcamp recommends ${recommendedPhotoRange}; add ${recommendedPhotoMinimum - listingPhotoMinimum} to pass the readiness photo check.`, action: `Add ${recommendedPhotoMinimum - listingPhotoMinimum} photos`, fix: () => patch({ photosFixed: true }) },
    { title: 'All-in pricing', icon: Tag, fixed: scenario.pricingFixed, detail: scenario.pricingFixed ? 'Price checked against the comparable-stay range for this scenario. Actual amounts: not provided.' : 'Compare the trip total with nearby stays for similar dates and amenities. Comparable-stay range: not provided.', action: 'Confirm comparable price', fix: () => patch({ pricingFixed: true }) },
  ];
  return (
    <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section className={panel} aria-labelledby="onsite-listing-title">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-extrabold uppercase tracking-wider text-[var(--green)]">Fictional listing</p><h2 id="onsite-listing-title" className="text-2xl font-extrabold">Fern Hollow Camp</h2></div><div className="flex flex-wrap items-center gap-2"><span className="status status-good !text-sm">Live</span><span className={`status !text-sm ${ready ? 'status-good' : 'status-warn'}`} role="status">{ready ? <Check size={16} aria-hidden="true" /> : <CircleAlert size={16} aria-hidden="true" />}{ready ? 'Meets standards' : 'Needs coaching'}</span></div></div>
        <p className="muted mt-2 text-base">Meeting standards means passing the checks, not having reviews. No incentive is offered.</p>
        <ul className="mt-3 space-y-2">
          {checks.map(({ title, icon: Icon, fixed, detail, action, fix }) => <li key={title} className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--line)] p-3">
            <span className="section-icon"><Icon size={20} aria-hidden="true" /></span><div className="min-w-0 flex-1 basis-48"><h3 className="font-extrabold">{title} <span className={`ml-1 text-sm ${fixed ? 'text-[var(--green)]' : 'text-[var(--warn)]'}`}>· {fixed ? 'Pass' : 'Fix'}</span></h3><p className="muted mt-0.5 text-base leading-snug">{detail}</p></div>
            {!fixed && <Button variant="outline" className="lp-button secondary whitespace-normal text-left" onClick={fix}>{action}</Button>}
          </li>)}
        </ul>
        <p className="muted mt-3 flex items-start gap-2 text-base"><Check size={18} className="mt-0.5 shrink-0 text-[var(--green)]" aria-hidden="true" />Other checks pass: description and arrival, toilet disclosure, privacy, response time, and calendar.</p>
        <p className="muted mt-3 text-base">Hosts go live right away. Coaching helps listings meet standards to earn a first booking in the first 30 days.</p>
      </section>
      <div className="space-y-3">
        <OnsiteCoach scenario={scenario} patch={patch} />
        <aside className={`${panel} bg-[var(--warm)]`} aria-labelledby="onsite-give-up-title">
          <h2 id="onsite-give-up-title" className="text-2xl font-extrabold">What this gives up</h2>
          <p className="muted mt-2 text-base sm:text-lg">Someone has to run the screener and coach hosts. The listing stays live while it works toward match-alert eligibility.</p>
          <label className="mt-3 block max-w-xs text-base font-bold">Coaching cost per listing ($)<span className="muted mt-0.5 block text-sm font-medium">Illustrative · editable</span><Input className="lp-input !text-base" type="number" min="0" step="any" placeholder="not provided" value={scenario.coachingCost} onChange={event => patch({ coachingCost: event.target.value })} /></label>
          {!ready && <p className="mt-3 text-base font-bold text-[var(--warn)]">Apply both fixes to continue the demo.</p>}
        </aside>
      </div>
    </div>
  );
}

export function CamperStop({ scenario, patch }: StopProps) {
  return (
    <div className="space-y-3">
      <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className={panel} aria-labelledby="onsite-trust-title">
          <div className="flex flex-wrap items-center gap-2"><h2 className="text-2xl font-extrabold">Fern Hollow Camp</h2><span className="status status-neutral !text-sm">Unbooked</span></div>
          <p className="muted mt-1 flex items-center gap-1.5 text-base"><MapPin size={16} className="shrink-0" aria-hidden="true" /> Pinewater Valley · Woodland tent site · No reviews yet</p>
          <p className="muted mt-2 text-base"><strong>Status comparison:</strong> Unbooked (this listing) versus “Booked, no review yet” (comparison only).</p>
          <div className="mt-3 rounded-xl bg-[var(--sage)] p-3">
            <h3 id="onsite-trust-title" className="flex items-center gap-2 text-lg font-extrabold"><ShieldCheck size={20} aria-hidden="true" /> What campers can verify without reviews</h3>
            <ul className="mt-2 grid gap-x-4 gap-y-1.5 text-base sm:grid-cols-2">
              <li>• {fernHollowAmenities.toilet.label}.</li><li>• {fernHollowAmenities.water.detail}</li>
              <li>• {fernHollowAmenities.showers.detail}</li><li>• {fernHollowAmenities.table.detail}</li>
              <li>• A shared walking trail leads to the tent clearing.</li><li>• Trees screen the clearing.</li>
            </ul>
          </div>
        </section>
        <section className={panel} aria-labelledby="onsite-match-title">
          <h2 id="onsite-match-title" className="flex items-center gap-2 text-xl font-extrabold"><BellRing size={21} aria-hidden="true" /> Match alert</h2>
          <div className="mt-3 flex items-start gap-3"><Switch id="onsite-match" className="lp-switch mt-1 shrink-0" checked={scenario.matchEnabled} onCheckedChange={matchEnabled => patch({ matchEnabled })} /><label htmlFor="onsite-match" className="cursor-pointer text-base font-bold sm:text-lg">Add fitting ready listings to emails and saved-search alerts campers already get.</label></div>
          <p className="muted mt-2 text-base">Ranking unchanged</p>
          <p className="mt-3 rounded-xl bg-[var(--sage)] px-3 py-2 text-base" aria-live="polite">{scenario.matchEnabled ? 'Preview only: Fern Hollow can appear in a Pinewater Valley alert for a camper who doesn’t need an on-site toilet. Nothing is sent.' : 'Preview off. No match is added to the alert.'}</p>
        </section>
      </div>
      <fieldset className={`${panel} min-w-0`}>
        <legend className="px-2 text-xl font-extrabold">Camper guardrails</legend>
        <p className="muted text-base">Stop thresholds: <strong>set before launch</strong>. Inputs are illustrative, not Hipcamp data.</p>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {guardrails.map(({ id, label }) => <label key={id} className="block text-base font-bold">{label}<Input className="lp-input !text-base" type="number" min="0" max={id === 'rating' ? undefined : 100} step="any" placeholder="not provided" value={scenario.thresholds[id]} onChange={event => patch({ thresholds: { ...scenario.thresholds, [id]: event.target.value } })} /></label>)}
        </div>
      </fieldset>
    </div>
  );
}

const outcomes = [
  ['Widen the cohort', 'If completed, reviewed stays improve and guardrails hold, add more gate-passing listings.'],
  ['Stop and diagnose', 'If bookings rise but reviewed stays don’t, check whether stays fell through or reviews are still pending.'],
  ['Read the funnel', 'If bookings are flat and guardrails hold, find where campers drop off before changing the test.'],
  ['Roll back', 'If a camper stop threshold is breached, turn off the match addition.'],
] as const;
const testSizes = [[100, 20], [400, 10], [1000, 6], [1500, 5]] as const;

export function DecisionStop({ scenario, patch }: StopProps) {
  return (
    <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section className={panel} aria-labelledby="onsite-holdout-title">
        <h2 id="onsite-holdout-title" className="text-2xl font-extrabold">Randomize gate-passing listings only</h2>
        <p className="muted mt-2 text-base"><strong>Holdout group:</strong> keeps today’s experience, without the added match alert.</p>
        <p className="muted mt-2 text-base"><strong>Test group:</strong> adds the match in existing alerts when the listing fits. The no-alert holdout shows what the match adds. No subsidy in either group.</p>
        <h3 className="mt-3 text-lg font-extrabold">How we’ll decide</h3>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">{outcomes.map(([title, detail]) => <li key={title} className="rounded-xl border border-[var(--line)] px-3 py-2"><h4 className="text-base font-extrabold">{title}</h4><p className="muted mt-0.5 text-base leading-snug">{detail}</p></li>)}</ul>
      </section>
      <section className={panel} aria-labelledby="onsite-size-title">
        <h2 id="onsite-size-title" className="text-2xl font-extrabold">Test size</h2>
        <p className="mt-1 text-base font-bold">Planning estimate. Analytics to confirm.</p>
        <p className="muted mt-1 text-base">39% baseline · 5% significance · 80% power. Two equal groups; outcome is first booking within 30 days.</p>
        <table className="mt-3 w-full text-left text-base" aria-label="Illustrative detectable booking-rate lift">
          <thead><tr className="bg-[var(--sage)]"><th scope="col" className="rounded-l-lg p-2">Listings per group</th><th scope="col" className="rounded-r-lg p-2">Detectable lift</th></tr></thead>
          <tbody>{testSizes.map(([size, lift]) => <tr key={size} className="border-b border-[var(--line)]"><th scope="row" className="p-2">{size.toLocaleString('en-US')}</th><td className="p-2">About {lift} points</td></tr>)}</tbody>
        </table>
      </section>
      <fieldset className={`${panel} min-w-0 lg:col-span-2`} aria-describedby="onsite-quality-note">
        <legend className="px-2 text-xl font-extrabold">AI coaching quality</legend>
        <p id="onsite-quality-note" className="muted text-base">Track the share of tips a reviewer changes or rejects, and the host acceptance rate. Illustrative fields; no measured results are provided.</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {([{ id: 'changedOrRejected', label: 'Tips a reviewer changes or rejects (%)' }, { id: 'accepted', label: 'Host acceptance rate (%)' }] as const).map(({ id, label }) => {
            const value = scenario.coachingQuality[id];
            const invalid = Number(value) < 0 || Number(value) > 100;
            return <label key={id} className="text-base font-bold">{label}<Input className="lp-input !text-base" type="number" min="0" max="100" step="any" placeholder="not provided" value={value} aria-invalid={invalid || undefined} aria-describedby={invalid ? `onsite-${id}-error` : undefined} onChange={event => patch({ coachingQuality: { ...scenario.coachingQuality, [id]: event.target.value } })} />{invalid && <span id={`onsite-${id}-error`} className="field-error">Enter a percentage from 0 to 100.</span>}</label>;
          })}
        </div>
      </fieldset>
    </div>
  );
}
