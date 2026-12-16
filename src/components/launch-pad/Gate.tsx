import { ArrowRight, CalendarDays, Camera, Check, ChevronDown, CircleHelp, ClipboardCheck, Clock, FileText, Gift, LockKeyhole, MapPin, Mountain, ShieldCheck, Tag, Trees, TriangleAlert } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { incentiveOptions, type ListingIncentive } from './incentives';

const listingOptions = [
  { name: 'None', description: 'Use new-listing exposure without an incentive.' },
  ...incentiveOptions,
] as const;

export const gateChecks = [
  { id: 'photos', icon: Camera, title: 'Minimum photo count', detail: 'Show the site, access route, and shared facilities.', fix: 'Add enough verified photos to meet the minimum.' },
  { id: 'description', icon: FileText, title: 'Complete description', detail: 'Explain what’s included, how to arrive, and what to bring.', fix: 'Finish the description and add arrival instructions.' },
  { id: 'toilet', icon: ClipboardCheck, title: 'Toilet type disclosed', detail: 'State the type of toilet and how to reach it.', fix: 'List the toilet type and where campers can find it.' },
  { id: 'privacy', icon: Trees, title: 'Privacy & distance listed', detail: 'Set expectations about neighbors and shared spaces.', fix: 'Describe the privacy and distance from neighboring sites.' },
  { id: 'response', icon: Clock, title: 'Response-time setting', detail: 'Set an expectation the host can reliably meet.', fix: 'Set a realistic response-time expectation.' },
  { id: 'calendar', icon: CalendarDays, title: 'Open calendar', detail: 'Make upcoming nights available to book.', fix: 'Open upcoming nights on the calendar.' },
  { id: 'pricing', icon: Tag, title: 'Price within nearby comparables', detail: 'Keep the nightly rate within the band for similar nearby stays.', fix: 'Adjust the nightly rate into the nearby comparable band.' },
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
    <div className="gate-grid">
      <section className="surface checklist" aria-labelledby="checklist-title">
        <div className="checklist-head">
          <div className="flex items-start gap-3.5"><span className="section-icon"><ShieldCheck size={21} aria-hidden="true" /></span><div><h2 id="checklist-title">Readiness checklist</h2><p className="muted mt-1 text-sm">Every check must pass before the listing gets a boost.</p></div></div>
          <span className={`status ${ready ? 'status-good' : 'status-warn'}`} role="status">{ready ? <Check size={14} aria-hidden="true" /> : <TriangleAlert size={14} aria-hidden="true" />}{ready ? 'Pass · Ready to launch' : 'Fail · Needs coaching'}</span>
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
              {id === 'photos' && <details className="photo-controls"><summary>Edit photo counts <ChevronDown size={14} aria-hidden="true" /></summary><div className="photo-fields">{([['actual', 'Verified photos'], ['minimum', 'Minimum required']] as const).map(([field, label]) => <label key={field}>{label}<span className="assumption">Assumption (edit me)</span><Input id={`photo-${field}`} className="lp-input" type="number" min={field === 'minimum' ? 1 : 0} step={1} value={photos[field]} onChange={(e) => setPhotos({ ...photos, [field]: e.target.value })} /></label>)}</div></details>}
            </li>
          ))}
        </ul>
        <div className="gate-note"><CircleHelp size={17} aria-hidden="true"/><p><span className="eyebrow block mb-1">GATE ASSUMPTION</span>Gated listings are assumed to perform at least as well as the 2025 cohort.</p></div>
      </section>
      <div className="gate-side">
        <section className="surface overflow-hidden" aria-labelledby="listing-title">
          <div className="photo woodland gate-photo" aria-hidden="true"><span className="photo-tag">FICTIONAL LISTING</span><Mountain className="photo-mark" size={33} strokeWidth={1.35} /></div>
          <div className="listing-body"><p className="eyebrow listing-kicker">NEW HOST SPOTLIGHT</p><h2 id="listing-title">Fern Hollow Camp</h2><p className="muted mt-1 flex items-center gap-1.5 text-sm"><MapPin size={15} aria-hidden="true" /> Pinewater Valley · Hosted by Rowan</p>
            <div className="eligibility"><span className="eligibility-icon">{ready ? <ShieldCheck size={17} aria-hidden="true" /> : <LockKeyhole size={17} aria-hidden="true" />}</span><div><p className="text-sm font-extrabold">{ready ? 'Exposure & incentives unlocked' : 'Exposure & incentives locked'}</p><p className="muted mt-0.5 text-xs">{ready ? 'This listing can receive new-listing exposure and incentives.' : 'Pass every check to qualify for a new-listing boost.'}</p></div></div>
            {ready && <fieldset className="mt-4 min-w-0" aria-describedby="incentive-options-help">
              <legend className="eyebrow listing-kicker"><span className="flex items-center gap-2"><Gift size={15} aria-hidden="true" /> CHOOSE A LISTING INCENTIVE</span></legend>
              <div className="mt-2 space-y-2">
                {listingOptions.map(({ name, description }) => <label key={name} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--line)] px-3 py-2 hover:border-[var(--green)] has-[:checked]:border-[var(--green)] has-[:checked]:bg-[var(--sage)]">
                  <input type="radio" name="listing-incentive" value={name} checked={incentive === name} onChange={() => selectIncentive(name)} className="mt-0.5 size-4 shrink-0 accent-[var(--green)]" />
                  <span><span className="block text-sm font-extrabold">{name === 'None' ? 'No incentive' : name}</span><span className="muted mt-0.5 block text-[13px] leading-snug">{description}</span></span>
                </label>)}
              </div>
              <p id="incentive-options-help" className="muted mt-2 text-xs">This choice updates the camper preview only. No real offer is applied.</p>
            </fieldset>}
          </div>
        </section>
        <section className="coach-card" aria-labelledby="coach-title">
          <div className="flex items-center gap-3"><span className="coach-icon">{ready ? <Check size={19} aria-hidden="true" /> : <TriangleAlert size={19} aria-hidden="true" />}</span><div><p className="eyebrow">{ready ? 'GATE PASSED' : 'HOST COACHING'}</p><h2 id="coach-title">{ready ? 'Ready for campers' : 'What to fix, in order'}</h2></div></div>
          {ready ? <p className="muted my-4 text-sm">All checks pass. See the trust signals and any selected incentive in the camper preview.</p> : <ol className="coach-list">{remaining.map(({ id, fix }, i) => <li key={id}><span aria-hidden="true">{i + 1}</span>{fix}</li>)}</ol>}
          <Button className={ready ? 'lp-button primary' : 'lp-button secondary'} onClick={preview}>Preview camper view <ArrowRight size={16} aria-hidden="true" /></Button>
        </section>
      </div>
    </div>
  );
}
