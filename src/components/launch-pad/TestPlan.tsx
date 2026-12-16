import { ClipboardCheck, FlaskConical, ShieldCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';

const camperMetrics = ['First-stay rating', 'Cancellation rate', 'Refund rate', 'Support contact rate'];
const assumptions = [
  'How search treats new listings today',
  'Whether alerts and saved searches exist',
  'Time between booking and review',
  'Share of new listings that would pass the gate',
];
const dataRequests = ['Review lag', 'Host churn by time to first booking', 'Funnel for the eligible cohort'];

export function TestPlan() {
  return (
    <div className="space-y-5">
      <section className="surface cohort-card" aria-labelledby="experiment-title">
        <div className="flex gap-3"><span className="section-icon"><FlaskConical size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">EXPERIMENT SEQUENCE</p><h2 id="experiment-title">Start with the alert, not the offer</h2></div></div>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          <li className="rounded-xl border border-[var(--line)] bg-[var(--sage)] p-4"><p className="eyebrow listing-kicker">FIRST TEST · NO SUBSIDY</p><h3 className="text-base font-extrabold">Alert campers who already showed interest</h3><p className="muted mt-1 text-sm">Compare the current experience with alerts for gated listings sent to campers who saved a search or wishlisted a stay in the area. Don’t change ranking or add a subsidy.</p></li>
          <li className="rounded-xl border border-[var(--line)] p-4"><p className="eyebrow listing-kicker">SECOND TEST · ONLY IF PRICE IS THE BARRIER</p><h3 className="text-base font-extrabold">Isolate the effect of one incentive</h3><p className="muted mt-1 text-sm">If healthy visits and lagging bookings point to price, compare the same experience with versus without one incentive. Keep the alert audience, readiness bar, and ranking unchanged.</p></li>
        </ol>
      </section>
      <section className="surface cohort-card" aria-labelledby="metrics-title">
        <div className="flex gap-3"><span className="section-icon"><ShieldCheck size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">SUCCESS METRICS & STOP THRESHOLDS</p><h2 id="metrics-title">Measure hosts, campers, and the marketplace</h2></div></div>
        <div className="my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--line)] p-3 text-sm"><h3 className="font-extrabold">Hosts</h3><ul className="muted mt-1 list-disc space-y-1 pl-4"><li>First booking within 30 days</li><li>First completed, reviewed stay</li><li>Still active at six months</li></ul><p className="muted mt-2 text-xs">Eligible-cohort baselines: Not provided</p></div>
          <div className="rounded-xl border border-[var(--line)] p-3 text-sm"><h3 className="font-extrabold">Marketplace</h3><ul className="muted mt-1 list-disc space-y-1 pl-4"><li>Cannibalization: bookings displaced from other listings or later periods</li><li>Incentive cost per incremental booking</li></ul><p className="muted mt-2 text-xs">Baselines: Not provided</p></div>
        </div>
        <h3 className="font-extrabold">Campers</h3><p className="muted mt-1 text-sm">Agree on stop thresholds before sending any alerts.</p>
        <ul className="guardrails">{camperMetrics.map(name => <li key={name}><ClipboardCheck size={18} aria-hidden="true" /><div><p className="font-extrabold">{name}</p><p className="muted text-sm">Baseline: not provided</p></div><label>Stop threshold<span className="sr-only"> for {name}</span><span className="assumption">Assumption (edit me)</span><Input className="lp-input" placeholder="Not provided" /></label></li>)}</ul>
      </section>
      <aside className="review-rule" aria-labelledby="decision-rule-title"><ShieldCheck size={20} className="shrink-0" aria-hidden="true" /><div><h2 id="decision-rule-title" className="eyebrow mb-1">DECISION RULE</h2><p><strong>Don’t scale on booking lift alone.</strong> If bookings rise but completed stays don’t, camper guardrails worsen, or the lift is mostly displacement, stop and diagnose.</p></div></aside>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="surface cohort-card" aria-labelledby="assumptions-title"><h2 id="assumptions-title">Assumptions to confirm with Hipcamp</h2><dl className="mt-3 space-y-2 text-sm">{assumptions.map(item => <div className="border-t border-[var(--line)] pt-2" key={item}><dt className="font-bold">{item}</dt><dd className="muted">Not provided</dd></div>)}</dl></section>
        <section className="surface cohort-card" aria-labelledby="data-requests-title"><h2 id="data-requests-title">Data I’d request</h2><dl className="mt-3 space-y-2 text-sm">{dataRequests.map(item => <div className="border-t border-[var(--line)] pt-2" key={item}><dt className="font-bold">{item}</dt><dd className="muted">Not provided</dd></div>)}</dl></section>
      </div>
    </div>
  );
}
