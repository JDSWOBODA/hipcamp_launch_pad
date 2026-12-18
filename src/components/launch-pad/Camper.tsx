import { useState } from 'react';
import { ArrowRight, CalendarCheck, Camera, Check, Clock, Gift, LockKeyhole, MapPin, ShieldCheck, Sparkles, Toilet, Trees, Truck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { incentiveOptions, type ListingIncentive } from './incentives';
import { MatchPreview } from './MatchPreview';
import { reviewChoices } from './reviewChoices';
import { fernHollowAmenities } from './fernHollowAmenities';
import { campPhotos } from './campPhotos';

const signals = {
  photos: { icon: Camera, title: 'Listing photos', detail: 'Hipcamp can count uploaded photos. The check does not establish that photos are accurate.' },
  toilet: { icon: Toilet, title: 'Toilet details', detail: fernHollowAmenities.toilet.detail },
  response: { icon: Clock, title: 'Host response time', detail: 'Computed from Hipcamp messaging timestamps. Measured response time: Not provided.' },
  cancellation: { icon: CalendarCheck, title: 'Flexible cancellation', detail: 'The concept offers a flexible cancellation option before check-in. Exact terms: Not provided.' },
  promise: { icon: ShieldCheck, title: 'First-stay promise', detail: 'If the site materially differs from its listing, campers can report it and ask for help. This is a concept, not a live guarantee.' },
  privacy: { icon: Trees, title: 'Site privacy', detail: 'Trees screen the tent clearing. Other campers may use the shared trail.' },
  vehicle: { icon: Truck, title: 'Vehicle size and parking', detail: 'A walking trail connects the parking area to the tent site. Maximum vehicle size and turnaround space: Not provided.' },
  kids: { icon: Users, title: 'Camping with kids', detail: 'Families would need to bring drinking water and plan around no on-site toilet. Age-specific suitability: Not provided.' },
} as const;

const experienceLevels = {
  'First-time camper': ['promise', 'photos', 'toilet', 'response', 'cancellation', 'privacy', 'vehicle', 'kids'],
  'Occasional camper': ['photos', 'toilet', 'cancellation', 'privacy', 'vehicle', 'kids', 'response', 'promise'],
  'Experienced camper': ['privacy', 'vehicle', 'photos', 'response', 'toilet', 'cancellation', 'kids', 'promise'],
} as const;

const tripPriorities = {
  'No priority': [],
  Bathrooms: ['toilet'],
  'Flexible Plans': ['cancellation'],
  Privacy: ['privacy'],
  'Vehicle Size': ['vehicle'],
  'Kid-Friendly': ['kids'],
  'Booking reassurance': ['promise', 'response'],
} as const;

const listings = {
  new: { title: 'Fern Hollow Camp', summary: 'Woodland tent site', host: 'Rowan', location: 'Pinewater Valley', photo: 'woodland', description: 'A tucked-away tent clearing reached by a shared walking trail. Best for self-contained campers who can bring drinking water and don’t need an on-site toilet.' },
  established: { title: 'Golden Bluff Camp', summary: 'Open meadow tent site', host: 'Sage', location: 'Pinewater Valley', photo: 'meadow', description: 'An open meadow pitch with a view across the valley. The listing describes how to reach the pitch and where to find the shared facilities.' },
} as const;

export function Camper({ ready, incentive, matchEnabled, setMatchEnabled, goToGate }: { ready: boolean; incentive: ListingIncentive; matchEnabled: boolean; setMatchEnabled: (value: boolean) => void; goToGate: () => void }) {
  const [experience, setExperience] = useState<keyof typeof experienceLevels>('First-time camper');
  const [priority, setPriority] = useState<keyof typeof tripPriorities>('No priority');
  const [selected, setSelected] = useState<keyof typeof listings>('new');
  const [bookingState, setBookingState] = useState<'Unbooked' | 'Booked, no review yet'>('Unbooked');
  const [requiresToilet, setRequiresToilet] = useState(false);
  const listing = listings[selected];
  const offer = incentiveOptions.find(({ name }) => name === incentive);
  const signalOrder = [...new Set([...tripPriorities[priority], ...experienceLevels[experience]])];
  return (
    <div className="space-y-5">
      <section className="surface p-4 sm:p-5" aria-labelledby="camper-lens-title">
        <p className="eyebrow listing-kicker">CAMPER LENS</p>
        <h2 id="camper-lens-title">What matters on this trip?</h2>
        <p className="muted mt-1 text-sm">Experience sets the default order. A trip priority brings those details to the top, whether you’re new to camping or have been doing it for years.</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <fieldset className="min-w-0"><legend className="mb-2 text-sm font-extrabold">Camping experience</legend>
            <div className="persona-options">{(Object.keys(experienceLevels) as (keyof typeof experienceLevels)[]).map(name => <Button variant="outline" key={name} onClick={() => setExperience(name)} aria-pressed={experience === name} className="persona-button whitespace-normal text-left">{name}</Button>)}</div>
          </fieldset>
          <fieldset className="min-w-0"><legend className="mb-2 text-sm font-extrabold">Trip priority</legend>
            <div className="persona-options">{(Object.keys(tripPriorities) as (keyof typeof tripPriorities)[]).map(name => <Button variant="outline" key={name} onClick={() => setPriority(name)} aria-pressed={priority === name} className="persona-button whitespace-normal text-left">{name}</Button>)}</div>
          </fieldset>
        </div>
        <p className="mt-4 rounded-xl bg-[var(--sage)] px-3 py-2 text-sm" aria-live="polite"><strong>Shown first on Fern Hollow’s listing:</strong> {signals[signalOrder[0]].title}. <span className="muted">This changes what’s shown first, not who gets a match alert.</span></p>
        <div className="mt-4 border-t border-[var(--line)] pt-3">
          <label className="flex w-fit cursor-pointer items-start gap-2.5 rounded-lg text-sm font-bold"><input type="checkbox" checked={requiresToilet} onChange={event => setRequiresToilet(event.target.checked)} aria-describedby="toilet-requirement-help" className="mt-0.5 size-4 shrink-0 accent-[var(--green)]" /> Camper needs an on-site toilet</label>
          <p id="toilet-requirement-help" className="muted mt-1 pl-[1.625rem] text-xs">This trip requirement affects match alerts, not the order of listing details.</p>
        </div>
      </section>
      <MatchPreview ready={ready} enabled={matchEnabled} setEnabled={setMatchEnabled} requiresToilet={requiresToilet} />
      <div className="camper-grid">
        <section aria-labelledby="search-title"><div className="view-heading"><p className="eyebrow listing-kicker">CAMPER PREVIEW</p><h2 id="search-title">Search results</h2><p className="muted mt-1 text-sm">Compare the new listing mockup with an established one.</p></div>
          <div className="space-y-3">{(['new', 'established'] as const).map((kind) => { const item = listings[kind]; return <button key={kind} className="result-card" aria-pressed={selected === kind} onClick={() => setSelected(kind)}><span className={`photo ${item.photo} result-photo`} aria-hidden="true"><img src={campPhotos[item.photo].src} alt="" loading="lazy" decoding="async" /></span><span className="min-w-0 flex-1"><span className={`status ${kind === 'new' ? 'status-good' : 'status-neutral'}`}>{kind === 'established' ? 'Established' : 'Live'}</span><span className="result-title">{item.title}</span><span className="muted block text-sm">{item.summary}</span></span><ArrowRight size={17} className="shrink-0" aria-hidden="true" /></button>; })}</div>
          <fieldset className="mt-4 rounded-xl border border-[var(--line)] px-3 pb-3" aria-describedby="patch-hypothesis">
            <legend className="px-1 text-sm font-extrabold">Fern Hollow booking state</legend>
            <div className="mt-1 flex flex-wrap gap-2">{(['Unbooked', 'Booked, no review yet'] as const).map(state => <Button key={state} variant="outline" className="persona-button h-auto whitespace-normal" aria-pressed={selected === 'new' && bookingState === state} onClick={() => { setSelected('new'); setBookingState(state); }}>{state}</Button>)}</div>
            <p id="patch-hypothesis" className="muted mt-2 text-xs"><strong>Hypothesis:</strong> Based on a spot-check of public listings in two markets, the First Hipcamper Club patch disappears at the first booking, before any review. Spot-check listing count: Not provided.</p>
          </fieldset>
          {!ready && <div className="preview-note"><LockKeyhole size={17} className="shrink-0" aria-hidden="true"/><div><p className="text-sm">Fern Hollow is live. It won’t qualify for a match alert or an incentive until it meets standards.</p><Button variant="link" className="text-link" onClick={goToGate}>Return to readiness gate <ArrowRight size={15} aria-hidden="true" /></Button></div></div>}
        </section>
        <article className="surface overflow-hidden" aria-labelledby="camper-listing-title">
          <div className={`photo ${listing.photo} detail-photo`}><img {...campPhotos[listing.photo]} loading="lazy" decoding="async" /><span className="photo-tag">FICTIONAL LISTING</span></div>
          <div className="detail-body" aria-live="polite"><p className="eyebrow listing-kicker">LISTING DETAIL</p><h2 id="camper-listing-title" className="detail-title">{listing.title}</h2><p className="muted mt-1 flex items-center gap-1.5 text-sm"><MapPin size={15} aria-hidden="true" /> {listing.location} · Hosted by {listing.host}</p><p className="mt-3 text-sm leading-relaxed">{listing.description}</p>
          {selected === 'new' && <div className="mt-3 flex flex-wrap items-center gap-2"><span className={`status ${bookingState === 'Unbooked' ? 'status-good' : 'status-neutral'}`}>{bookingState === 'Unbooked' ? <><Sparkles size={14} aria-hidden="true" /> First Hipcamper Club patch</> : 'Booked 2 times'}</span><span className="muted text-sm">No reviews yet</span></div>}
          {selected === 'new' ? <><section className="mt-4" aria-labelledby="amenities-title"><h3 id="amenities-title" className="text-base font-extrabold">Amenities at a glance</h3><ul className="mt-2 grid gap-2 sm:grid-cols-2">{Object.values(fernHollowAmenities).map(({ label, detail }) => <li key={label} className="min-w-0 rounded-xl border border-[var(--line)] px-3 py-2 text-sm"><p className="font-bold">{label}</p><p className="muted mt-0.5 text-xs">{label === fernHollowAmenities.toilet.label ? 'Best for self-contained campers.' : detail}</p></li>)}</ul><p className="muted mt-2 text-xs">All-in trip price: Not provided.</p></section><section className="trust-panel" aria-labelledby="trust-title"><div className="flex items-center gap-2"><ShieldCheck size={19} aria-hidden="true"/><h3 id="trust-title">What the listing discloses</h3></div><p className="muted mb-2 mt-1 text-sm">These details show what the listing discloses and which readiness checks the prototype models. They don’t guarantee the stay.</p><ol>{signalOrder.map((key) => { const { icon: Icon, title, detail } = signals[key]; return <li key={key}><Icon size={17} aria-hidden="true"/><div><p className="font-bold">{title}</p><p className="muted text-sm">{detail}</p></div></li>; })}</ol></section>
          {ready && offer && <div className="credit-banner"><span className="coach-icon"><Gift size={19} aria-hidden="true" /></span><div><h3>{offer.camperTitle}</h3><p className="text-sm">{offer.camperDescription}</p></div></div>}</> : <div className="trust-panel"><div className="flex items-center gap-2"><Check size={18} aria-hidden="true"/><h3>Established listing</h3></div><p className="muted mt-2 text-sm">An established listing can build confidence through past guest reviews. Campers can respond with {reviewChoices.map(({ label }) => label).join(', ')}. Response breakdown: Not provided. This listing isn’t part of the new-listing incentive.</p></div>}
          </div>
        </article>
      </div>
      <aside className="review-rule"><Sparkles size={20} className="shrink-0" aria-hidden="true"/><p><span className="eyebrow block mb-1">THE REVIEW RULE</span>The proposed founding-guest credit is separate from the patch. It rewards completing a stay and leaving an honest review, never a positive one.</p></aside>
    </div>
  );
}
