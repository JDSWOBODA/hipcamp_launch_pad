import { useState } from 'react';
import { BellRing, LockKeyhole } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { fernHollowAmenities } from './fernHollowAmenities';

export function MatchPreview({ ready, enabled, setEnabled }: { ready: boolean; enabled: boolean; setEnabled: (value: boolean) => void }) {
  const [cap, setCap] = useState('');
  const [requiresToilet, setRequiresToilet] = useState(false);
  const previewing = ready && enabled;
  const fitsCamper = !requiresToilet || fernHollowAmenities.toilet.available;
  const invalidCap = cap !== '' && (!Number.isSafeInteger(Number(cap)) || Number(cap) < 1);

  return (
    <section className="surface p-4 sm:p-5" aria-labelledby="match-title">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="section-icon"><BellRing size={19} aria-hidden="true" /></span>
          <div><h2 id="match-title"><label htmlFor="preview-match">Match with interested campers</label></h2><p className="muted mt-1 text-sm font-bold">No ranking change; no subsidy</p></div>
        </div>
        <Switch id="preview-match" className="lp-switch mt-1 shrink-0" checked={previewing} disabled={!ready} onCheckedChange={setEnabled} aria-describedby="match-help" />
      </div>
      <p className="muted mt-3 text-sm"><strong>Assumption:</strong> Hipcamp already has saved searches and sends targeted email follow-ups based on how deeply a camper interacted with a listing.</p>
      <p id="match-help" className="muted mt-2 text-sm">Add fitting ready listings to the emails and saved-search alerts campers already get. {ready ? 'This preview assumes the camper saved a search in Pinewater Valley.' : 'Pass the readiness gate to preview a match.'}</p>
      <p className="mt-3 rounded-xl border border-[var(--line)] px-3 py-2 text-sm"><strong>Check this:</strong> Follow-up signals come from listing interactions. A new listing with no interactions yet may rarely appear in those emails.</p>
      <div className="mt-3 grid items-start gap-3 sm:grid-cols-2">
        <label className="text-sm font-bold">Maximum alerts per listing<span className="assumption">Assumption (edit me)</span><Input type="number" min={1} step={1} className="lp-input" placeholder="Not provided" value={cap} onChange={event => setCap(event.target.value)} aria-invalid={invalidCap || undefined} aria-describedby={invalidCap ? 'match-cap-error' : undefined} />{invalidCap && <span id="match-cap-error" className="field-error">Enter a positive whole number.</span>}</label>
        <dl className="rounded-xl border border-[var(--line)] px-3 py-2 text-sm"><dt className="font-extrabold">Matching campers</dt><dd className="muted">Not provided</dd><dd className="muted mt-0.5 text-xs">Proposed inputs: saved searches, depth of listing interactions, and campsite requirements.</dd></dl>
      </div>
      <label className="mt-3 flex w-fit cursor-pointer items-start gap-2.5 rounded-lg text-sm font-bold"><input type="checkbox" checked={requiresToilet} onChange={event => setRequiresToilet(event.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[var(--green)]" /> Camper needs an on-site toilet</label>
      <div aria-live="polite">
        {!ready ? <p className="muted mt-3 flex items-center gap-1.5 text-xs"><LockKeyhole size={14} aria-hidden="true" /> Match alert locked until the listing passes.</p> : previewing && (fitsCamper ? <div className="preview-note"><BellRing size={18} className="shrink-0" aria-hidden="true" /><div><p className="eyebrow listing-kicker">SAVED-SEARCH ALERT PREVIEW · NOT SENT</p><h3 className="font-extrabold">New campsite in an area you saved</h3><p className="muted mt-1 text-sm">Fern Hollow Camp is a woodland tent site in Pinewater Valley for self-contained campers. {fernHollowAmenities.toilet.label}. Bring drinking water.</p></div></div> : <div className="preview-note"><div><p className="font-extrabold">No match · No alert addition</p><p className="muted mt-1 text-sm">The camper needs an on-site toilet. Fern Hollow passes the readiness gate, but it doesn’t meet that requirement.</p></div></div>)}
      </div>
    </section>
  );
}
