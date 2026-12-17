import { FlaskConical, ShieldCheck } from 'lucide-react';
import { GuardrailScenario } from './GuardrailScenario';
import { TestSize } from './TestSize';

const assumptionsToConfirm = [
  'How search treats new listings today',
  'How often existing follow-up emails can surface listings with no interactions yet',
  'What the existing listing shield means and how widely first-guest recognition appears',
  'Time between booking and review',
  'Share of new listings that would pass the gate',
];
const dataRequests = ['Review lag', 'Host churn by time to first booking', 'Funnel for the eligible cohort'];

export function TestPlan() {
  return (
    <div className="space-y-5">
      <section className="surface cohort-card" aria-labelledby="experiment-title">
        <div className="flex gap-3"><span className="section-icon"><FlaskConical size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">EXPERIMENT SEQUENCE</p><h2 id="experiment-title">Compare gate-passing listings to gate-passing listings</h2></div></div>
        <ol className="mt-4 grid gap-3 lg:grid-cols-3">
          <li className="rounded-xl border border-[var(--line)] p-4"><p className="eyebrow listing-kicker">1 · GATE AND COACHING</p><h3 className="text-base font-extrabold">Get listings ready first</h3><p className="muted mt-1 text-sm">Apply the same gate and coaching to both groups. Listings that haven’t passed don’t enter the test.</p></li>
          <li className="rounded-xl border border-[var(--line)] bg-[var(--sage)] p-4"><p className="eyebrow listing-kicker">2 · MATCH · NO SUBSIDY</p><h3 className="text-base font-extrabold">Test the match in existing channels</h3><p className="muted mt-1 text-sm">Randomize only gate-passing listings in the same pilot markets and time period. Listings in the <strong>test group</strong> can be added to existing emails and saved-search alerts when they fit. The <strong>holdout group</strong> gets the current experience without that addition. Ranking stays unchanged.</p></li>
          <li className="rounded-xl border border-[var(--line)] p-4"><p className="eyebrow listing-kicker">3 · INCENTIVE · FIRST TO CUT</p><h3 className="text-base font-extrabold">Isolate the effect of one incentive</h3><p className="muted mt-1 text-sm">Consider it only if listing views are healthy but bookings are weak. Compare all-in totals and check availability and fit. If price looks like the barrier, test the same match experience with and without one incentive.</p></li>
        </ol>
        <aside className="mt-4 rounded-xl border border-[var(--line)] p-3 text-sm" aria-labelledby="listing-observation-title">
          <h3 id="listing-observation-title" className="font-extrabold">Keep the camper experience comparable</h3>
          <p className="muted mt-1">Keep the existing First Hipcamper Club patch rules, amenity disclosures, and all-in pricing display the same in the test group and holdout group. The founding-guest credit is separate and never depends on a positive review.</p>
        </aside>
      </section>
      <TestSize />
      <section className="surface cohort-card" aria-labelledby="metrics-title">
        <div className="flex gap-3"><span className="section-icon"><ShieldCheck size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">SUCCESS METRICS & STOP THRESHOLDS</p><h2 id="metrics-title">Measure hosts, campers, and the marketplace</h2></div></div>
        <div className="my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--line)] p-3 text-sm"><h3 className="font-extrabold">Hosts</h3><ul className="muted mt-1 list-disc space-y-1 pl-4"><li>First booking within 30 days</li><li>First completed, reviewed stay</li><li>Still active at six months</li></ul><p className="muted mt-2 text-xs">Eligible-cohort baselines: Not provided</p></div>
          <div className="rounded-xl border border-[var(--line)] p-3 text-sm"><h3 className="font-extrabold">Marketplace</h3><ul className="muted mt-1 list-disc space-y-1 pl-4"><li>Cannibalization: bookings displaced from other listings or later periods</li><li>Incentive cost per incremental booking</li></ul><p className="muted mt-2 text-xs">Baselines: Not provided</p></div>
        </div>
        <GuardrailScenario />
      </section>
      <aside className="review-rule" aria-labelledby="decision-rule-title"><ShieldCheck size={20} className="shrink-0" aria-hidden="true" /><div><h2 id="decision-rule-title" className="eyebrow mb-1">DECISION RULE</h2><p><strong>Expansion rule:</strong> Expand on completed, reviewed stays, not on listing count.</p><p className="mt-1">Don’t scale on booking lift alone. If bookings rise but completed stays don’t, camper guardrails worsen, or the lift is mostly displacement, stop and diagnose.</p></div></aside>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="surface cohort-card" aria-labelledby="assumptions-title">
          <h2 id="assumptions-title">Assumptions to confirm with Hipcamp</h2>
          <ul role="list" className="mt-3 space-y-2 text-sm font-bold">
            {assumptionsToConfirm.map(item => <li className="border-t border-[var(--line)] pt-2" key={item}>{item}</li>)}
          </ul>
        </section>
        <section className="surface cohort-card" aria-labelledby="data-requests-title">
          <h2 id="data-requests-title">Data I’d request</h2>
          <ul role="list" className="mt-3 space-y-2 text-sm font-bold">
            {dataRequests.map(item => <li className="border-t border-[var(--line)] pt-2" key={item}>{item}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
