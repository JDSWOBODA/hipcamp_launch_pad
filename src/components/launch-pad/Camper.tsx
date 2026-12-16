import { useState } from 'react';
import { ArrowRight, CalendarCheck, Camera, Check, Clock, Gift, LockKeyhole, MapPin, ShieldCheck, Sparkles, Toilet, Trees } from 'lucide-react';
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
  privacy: { icon: Trees, title: 'Privacy and access', detail: 'The clearing is screened by trees, with a shared trail from the parking area.' },
} as const;

const personas = {
  'First-time camper': { order: ['promise', 'photos', 'toilet', 'response', 'cancellation', 'privacy'], note: 'Start with reassurance about what happens if the stay isn’t as described.' },
  'Experienced camper': { order: ['privacy', 'photos', 'response', 'toilet', 'cancellation', 'promise'], note: 'Start with the site layout and access, then help campers assess the listing photos.' },
  Family: { order: ['toilet', 'cancellation', 'photos', 'privacy', 'promise', 'response'], note: 'Start with bathroom access and flexibility if plans change.' },
} as const;

const listings = {
  new: { title: 'Fern Hollow Camp', summary: 'Woodland tent site', host: 'Rowan', location: 'Pinewater Valley', photo: 'woodland', description: 'A tucked-away tent clearing reached by a shared walking trail. Best for self-contained campers who can bring drinking water and don’t need an on-site toilet.' },
  established: { title: 'Golden Bluff Camp', summary: 'Open meadow tent site', host: 'Sage', location: 'Pinewater Valley', photo: 'meadow', description: 'An open meadow pitch with a view across the valley. The listing describes how to reach the pitch and where to find the shared facilities.' },
} as const;

export function Camper({ ready, incentive, matchEnabled, setMatchEnabled, goToGate }: { ready: boolean; incentive: ListingIncentive; matchEnabled: boolean; setMatchEnabled: (value: boolean) => void; goToGate: () => void }) {
  const [persona, setPersona] = useState<keyof typeof personas>('First-time camper');
  const [selected, setSelected] = useState<keyof typeof listings>('new');
  const listing = listings[selected];
  const offer = incentiveOptions.find(({ name }) => name === incentive);
  const activePersona = personas[persona];
  return (
    <div className="space-y-5">
      <section className="surface persona-card" aria-labelledby="persona-title">
        <div><p className="eyebrow listing-kicker">PERSONA LENS</p><h2 id="persona-title">Who’s looking for a stay?</h2><p className="muted mt-1 text-sm" aria-live="polite">{activePersona.note}</p></div>
        <div className="persona-options" role="group" aria-label="Camper persona">{(Object.keys(personas) as (keyof typeof personas)[]).map((name) => <Button variant="outline" key={name} onClick={() => setPersona(name)} aria-pressed={persona === name} className="persona-button">{name}</Button>)}</div>
      </section>
      <MatchPreview ready={ready} enabled={matchEnabled} setEnabled={setMatchEnabled} />
      <div className="camper-grid">
        <section aria-labelledby="search-title"><div className="view-heading"><p className="eyebrow listing-kicker">CAMPER PREVIEW</p><h2 id="search-title">Search results</h2><p className="muted mt-1 text-sm">Compare the new listing mockup with an established one.</p></div>
          <div className="space-y-3">{(['new', 'established'] as const).map((kind) => { const item = listings[kind]; return <button key={kind} className="result-card" aria-pressed={selected === kind} onClick={() => setSelected(kind)}><span className={`photo ${item.photo} result-photo`} aria-hidden="true"><img src={campPhotos[item.photo].src} alt="" loading="lazy" decoding="async" /></span><span className="min-w-0 flex-1"><span className={`status ${kind === 'new' && ready ? 'status-good' : 'status-neutral'}`}>{kind === 'established' ? 'Established' : ready ? 'New listing' : 'New · Draft preview'}</span><span className="result-title">{item.title}</span><span className="muted block text-sm">{item.summary}</span></span><ArrowRight size={17} className="shrink-0" aria-hidden="true" /></button>; })}</div>
          {!ready && <div className="preview-note"><LockKeyhole size={17} className="shrink-0" aria-hidden="true"/><div><p className="text-sm">Fern Hollow is shown here for comparison only. It won’t qualify for a match alert or an incentive until it passes the gate.</p><Button variant="link" className="text-link" onClick={goToGate}>Return to readiness gate <ArrowRight size={15} aria-hidden="true" /></Button></div></div>}
        </section>
        <article className="surface overflow-hidden" aria-labelledby="camper-listing-title">
          <div className={`photo ${listing.photo} detail-photo`}><img {...campPhotos[listing.photo]} loading="lazy" decoding="async" /><span className="photo-tag">FICTIONAL LISTING</span></div>
          <div className="detail-body" aria-live="polite"><p className="eyebrow listing-kicker">LISTING DETAIL</p><h2 id="camper-listing-title" className="detail-title">{listing.title}</h2><p className="muted mt-1 flex items-center gap-1.5 text-sm"><MapPin size={15} aria-hidden="true" /> {listing.location} · Hosted by {listing.host}</p><p className="mt-3 text-sm leading-relaxed">{listing.description}</p>
          {selected === 'new' ? <><section className="mt-4" aria-labelledby="amenities-title"><h3 id="amenities-title" className="text-base font-extrabold">Amenities at a glance</h3><ul className="mt-2 grid gap-2 sm:grid-cols-2">{Object.values(fernHollowAmenities).map(({ label, detail }) => <li key={label} className="min-w-0 rounded-xl border border-[var(--line)] px-3 py-2 text-sm"><p className="font-bold">{label}</p><p className="muted mt-0.5 text-xs">{label === fernHollowAmenities.toilet.label ? 'Best for self-contained campers.' : detail}</p></li>)}</ul><p className="muted mt-2 text-xs">All-in trip price: Not provided.</p></section><section className="trust-panel" aria-labelledby="trust-title"><div className="flex items-center gap-2"><ShieldCheck size={19} aria-hidden="true"/><h3 id="trust-title">{ready ? 'What the listing discloses' : 'Trust panel preview'}</h3></div><p className="muted mb-2 mt-1 text-sm">{ready ? 'No reviews yet. These details show what the listing discloses and which readiness checks the prototype models. They don’t guarantee the stay.' : 'The listing hasn’t passed the readiness gate. These details are for preview only.'}</p><ol>{activePersona.order.map((key) => { const { icon: Icon, title, detail } = signals[key]; return <li key={key}><Icon size={17} aria-hidden="true"/><div><p className="font-bold">{title}</p><p className="muted text-sm">{detail}</p></div></li>; })}</ol></section>
          {ready && offer && <div className="credit-banner"><span className="coach-icon"><Gift size={19} aria-hidden="true" /></span><div><h3>{offer.camperTitle}</h3><p className="text-sm">{offer.camperDescription}</p></div></div>}</> : <div className="trust-panel"><div className="flex items-center gap-2"><Check size={18} aria-hidden="true"/><h3>Established listing</h3></div><p className="muted mt-2 text-sm">An established listing can build confidence through past guest reviews. Campers can respond with {reviewChoices.map(({ label }) => label).join(', ')}. Response breakdown: Not provided. This listing isn’t part of the new-listing incentive.</p></div>}
          </div>
        </article>
      </div>
      <aside className="review-rule"><Sparkles size={20} className="shrink-0" aria-hidden="true"/><p><span className="eyebrow block mb-1">THE REVIEW RULE</span>Rewards are for completing a stay and leaving an honest review, never for a positive one.</p></aside>
    </div>
  );
}
