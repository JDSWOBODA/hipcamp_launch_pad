import { ArrowRight, CalendarDays, Camera, Check, ChevronDown, CircleHelp, ClipboardCheck, Clock, FileText, Gift, LockKeyhole, MapPin, ShieldCheck, Tag, Trees, TriangleAlert } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { incentiveOptions, type ListingIncentive } from './incentives';
import { campPhotos } from './campPhotos';
import { listingPhotoMinimum, recommendedPhotoMinimum, recommendedPhotoRange } from './photoReadiness';

const listingOptions = [
  { name: 'None', description: 'Start with a match alert, without a ranking change or subsidy.' },
  ...incentiveOptions,
] as const;

export const gateChecks = [
  { id: 'photos', icon: Camera, title: 'Listing photos meet the readiness target', detail: `A listing needs ${listingPhotoMinimum} photos to be created. Hipcamp recommends ${recommendedPhotoRange}; this gate starts with a target of ${recommendedPhotoMinimum}.`, fix: 'Add photos to meet the readiness target.' },
  { id: 'description', icon: FileText, title: 'Listing description and arrival fields are filled', detail: 'Check that the listing says what’s included, how to arrive, and what to bring.', fix: 'Complete the description and arrival fields.' },
  { id: 'toilet', icon: ClipboardCheck, title: 'Toilet availability is explicitly disclosed', detail: '“No toilet on site” can be a complete disclosure where applicable requirements allow it. If a toilet is provided, record its type, privacy, and distance. A blank field does not pass.', fix: 'State whether there is a toilet on site. If there is one, add its type, privacy, and distance.' },
  { id: 'privacy', icon: Trees, title: 'Site privacy and shared access are disclosed', detail: 'Check that the listing describes screening, neighbors, and shared spaces.', fix: 'Record the site’s privacy and shared access.' },
  { id: 'response', icon: Clock, title: 'Response time computed from messages', detail: 'Use Hipcamp messaging timestamps, not a host promise. Measured response time: Not provided.', fix: 'Review messaging history; keep this check open until response time can be computed.' },
  { id: 'calendar', icon: CalendarDays, title: 'Calendar has bookable dates', detail: 'Check availability against the booking calendar.', fix: 'Open upcoming nights on the calendar.' },
  { id: 'pricing', icon: Tag, title: 'All-in price is within the nearby comparable band', detail: 'Compare the displayed trip total with nearby stays for similar dates and amenities. Comparable band: Not provided.', fix: 'Review the all-in trip price against comparable nearby stays.' },
] as const;

type Photos = { actual: string; minimum: string };

type GateProps = {
  readiness: Record<string, boolean>;
  ready: boolean;
  photos: Photos;
  setPhotos: (value: Photos) => void;
  toggle: (id: string) => void;
  incentive: ListingIncentive;
  selectIncentive: (value: ListingIncentive) => void;
  preview: () => void;
};

export function Gate({ readiness, ready, photos, setPhotos, toggle, incentive, selectIncentive, preview }: GateProps) {
  const remaining = gateChecks.filter(({ id }) => !readiness[id]);
  return (
    <>
    <div className="gate-grid">
      <section className="surface checklist" aria-labelledby="checklist-title">
        <div className="checklist-head">
          <div className="flex items-start gap-3.5"><span className="section-icon"><ShieldCheck size={21} aria-hidden="true" /></span><div><h2 id="checklist-title">Readiness checklist</h2><p className="muted mt-1 text-sm">Meeting standards means passing the checks, not having reviews.</p><p className="muted mt-1 text-sm">Every check must pass to make the listing eligible for alerts. A match still depends on what the camper needs.</p></div></div>
          <span className={`status ${ready ? 'status-good' : 'status-warn'}`} role="status">{ready ? <Check size={14} aria-hidden="true" /> : <TriangleAlert size={14} aria-hidden="true" />}{ready ? 'Meets standards' : 'Needs coaching'}</span>
        </div>
        <div className="progress-track" aria-hidden="true"><div style={{ width: `${(gateChecks.length - remaining.length) / gateChecks.length * 100}%` }} /></div>
        <ul className="check-rows">
          {gateChecks.map(({ id, icon: Icon, title, detail }) => (
            <li key={id}>
              <div className="check-row">
                <span className="check-icon"><Icon size={18} aria-hidden="true" /></span>
                <div className="min-w-0 flex-1"><label className="row-title" htmlFor={id === 'photos' ? 'photo-actual' : `check-${id}`}>{title}</label><p className="muted text-[13px] leading-snug">{detail}</p></div>
                <div className="row-controls">
                  <span className={`row-state ${readiness[id] ? 'is-good' : 'is-warn'}`}>{readiness[id] ? <Check size={14} aria-hidden="true" /> : <span className="state-dot" />}{readiness[id] ? 'Pass' : 'Fix'}</span>
                  {id !== 'photos' && <Switch id={`check-${id}`} checked={readiness[id]} onCheckedChange={() => toggle(id)} className="lp-switch" />}
                </div>
              </div>
              {id === 'photos' && <details className="photo-controls"><summary>Edit photo counts <ChevronDown size={14} aria-hidden="true" /></summary><div className="photo-fields">{([['actual', 'Uploaded photos'], ['minimum', 'Readiness target']] as const).map(([field, label]) => <label key={field}>{label}<span className="assumption">Assumption (edit me)</span><Input id={`photo-${field}`} className="lp-input" type="number" min={field === 'minimum' ? listingPhotoMinimum : 0} step={1} value={photos[field]} onChange={(e) => setPhotos({ ...photos, [field]: e.target.value })} /></label>)}</div></details>}
            </li>
          ))}
        </ul>
        <p className="muted mt-3 text-sm">Hosts go live right away. Coaching helps listings meet standards to earn a first booking in the first 30 days.</p>
        <div className="gate-note"><CircleHelp size={17} aria-hidden="true"/><p><span className="eyebrow block mb-1">GATE ASSUMPTION</span>Gated listings are assumed to perform at least as well as the 2025 cohort.</p></div>
        <aside className="mt-3 rounded-xl border border-[var(--line)] px-3 py-2.5 text-sm"><h3 className="font-extrabold">Why readiness comes first</h3><p className="muted mt-1">From my own experience: I camped about 20 nights and started to host, and toilet setup stalled me. One person’s view, not evidence.</p></aside>
      </section>
      <div className="gate-side">
        <section className="surface overflow-hidden" aria-labelledby="listing-title">
          <div className="photo woodland gate-photo"><img {...campPhotos.woodland} loading="lazy" decoding="async" /><span className="photo-tag">FICTIONAL LISTING</span></div>
          <div className="listing-body"><p className="eyebrow listing-kicker">NEW HOST SPOTLIGHT</p><div className="flex flex-wrap items-center gap-2"><h2 id="listing-title">Fern Hollow Camp</h2><span className="status status-good">Live</span></div><p className="muted mt-1 flex items-center gap-1.5 text-sm"><MapPin size={15} aria-hidden="true" /> Pinewater Valley · Hosted by Rowan</p>
            <div className="eligibility"><span className="eligibility-icon">{ready ? <ShieldCheck size={17} aria-hidden="true" /> : <LockKeyhole size={17} aria-hidden="true" />}</span><div><p className="text-sm font-extrabold">Match alerts & offer previews</p><p className="muted mt-0.5 text-xs">{ready ? 'Start with alerts to interested campers, without changing search ranking or offering a subsidy.' : 'Fern Hollow is live. Pass every check to qualify for match alerts and offer previews.'}</p></div></div>
            {ready && <fieldset className="mt-4 min-w-0" aria-describedby="incentive-options-help">
              <legend className="eyebrow listing-kicker"><span className="flex items-center gap-2"><Gift size={15} aria-hidden="true" /> CHOOSE A LISTING INCENTIVE</span></legend>
              <div className="mt-2 space-y-2">
                {listingOptions.map(({ name, description }) => <label key={name} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--line)] px-3 py-2 hover:border-[var(--green)] has-[:checked]:border-[var(--green)] has-[:checked]:bg-[var(--sage)]">
                  <input type="radio" name="listing-incentive" value={name} checked={incentive === name} onChange={() => selectIncentive(name)} className="mt-0.5 size-4 shrink-0 accent-[var(--green)]" />
                  <span><span className="block text-sm font-extrabold">{name === 'None' ? 'No incentive' : name}</span><span className="muted mt-0.5 block text-[13px] leading-snug">{description}</span></span>
                </label>)}
              </div>
              <p id="incentive-options-help" className="muted mt-2 text-xs">Incentive: first to cut. Start with no incentive; test an offer only if listing views are healthy, bookings are weak, and price looks like the barrier. This choice updates the camper preview, not the calculator.</p>
            </fieldset>}
          </div>
        </section>
        <section className="coach-card" aria-labelledby="coach-title">
          <div className="flex items-center gap-3"><span className="coach-icon">{ready ? <Check size={19} aria-hidden="true" /> : <TriangleAlert size={19} aria-hidden="true" />}</span><div><p className="eyebrow">{ready ? 'CHECKS PASSED' : 'HOST COACHING'}</p><h2 id="coach-title">{ready ? 'Meets standards' : 'What to fix, in order'}</h2></div></div>
          {ready ? <p className="muted my-4 text-sm">All checks pass. See the trust signals and any selected incentive in the camper preview.</p> : <ol className="coach-list">{remaining.map(({ id, fix }, i) => <li key={id}><span aria-hidden="true">{i + 1}</span>{fix}</li>)}</ol>}
          <Button className={ready ? 'lp-button primary' : 'lp-button secondary'} onClick={preview}>Preview camper view <ArrowRight size={16} aria-hidden="true" /></Button>
        </section>
      </div>
    </div>
    <section className="surface mt-5 p-4 sm:p-5" aria-labelledby="host-path-title">
      <h3 id="host-path-title" className="eyebrow listing-kicker">ILLUSTRATIVE FOUR-WEEK HOST PATH</h3>
      <ol role="list" className="mt-3 grid gap-3 text-sm font-bold leading-snug sm:grid-cols-2 lg:grid-cols-4">
        {[
          'Go live and start coaching',
          'Consider an intro rate only if price is the barrier',
          'Respond to campers',
          'Review the first stay and ask for honest feedback',
        ].map((step, index) => (
          <li key={step} className="flex items-start gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3">
            <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--sage)] text-xs font-extrabold text-[var(--green)]">{index + 1}</span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </section>
    </>
  );
}
