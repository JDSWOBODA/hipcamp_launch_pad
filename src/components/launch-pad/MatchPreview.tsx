import { useState } from 'react';
import { BellRing, LockKeyhole } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';

export function MatchPreview({ ready, enabled, setEnabled }: { ready: boolean; enabled: boolean; setEnabled: (value: boolean) => void }) {
  const [cap, setCap] = useState('');
  const previewing = ready && enabled;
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
      <p id="match-help" className="muted mt-3 text-sm">{ready ? 'Preview an alert for campers who saved a search or wishlisted a stay in Pinewater Valley.' : 'Pass readiness to preview an alert to campers who already showed interest in Pinewater Valley.'}</p>
      <div className="mt-3 grid items-start gap-3 sm:grid-cols-2">
        <label className="text-sm font-bold">Maximum alerts per listing<span className="assumption">Assumption (edit me)</span><Input type="number" min={1} step={1} className="lp-input" placeholder="Not provided" value={cap} onChange={event => setCap(event.target.value)} aria-invalid={invalidCap || undefined} aria-describedby={invalidCap ? 'match-cap-error' : undefined} />{invalidCap && <span id="match-cap-error" className="field-error">Enter a positive whole number.</span>}</label>
        <dl className="rounded-xl border border-[var(--line)] px-3 py-2 text-sm"><dt className="font-extrabold">Matching campers</dt><dd className="muted">Not provided</dd><dd className="muted mt-0.5 text-xs">Source: Hipcamp saved searches and wishlists.</dd></dl>
      </div>
      <div aria-live="polite">
        {previewing ? <div className="preview-note"><BellRing size={18} className="shrink-0" aria-hidden="true" /><div><p className="eyebrow listing-kicker">NOTIFICATION PREVIEW · NOT SENT</p><h3 className="font-extrabold">New and verified near you</h3><p className="muted mt-1 text-sm">Fern Hollow Camp is a new woodland tent site in Pinewater Valley, an area you saved.</p><p className="muted mt-1 text-xs">“New and verified” describes checks Hipcamp can substantiate. It doesn’t guarantee the stay.</p></div></div> : !ready && <p className="muted mt-3 flex items-center gap-1.5 text-xs"><LockKeyhole size={14} aria-hidden="true" /> Match alert locked until the listing passes.</p>}
      </div>
    </section>
  );
}
