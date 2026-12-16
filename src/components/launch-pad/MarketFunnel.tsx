import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const marketScenarios = [
  { id: 'reference', name: 'Reference', eligible: 1000, impressions: 900, views: 700, booked: 390, stayed: 320, reviewed: 210 },
  { id: 'oahu', name: 'Oahu', eligible: 35, impressions: 30, views: 22, booked: 14, stayed: 11, reviewed: 8 },
  { id: 'bend', name: 'Bend', eligible: 500, impressions: 440, views: 320, booked: 170, stayed: 135, reviewed: 90 },
] as const;

type MarketScenario = typeof marketScenarios[number];
const stages = [
  { key: 'impressions', title: 'Eligible impressions', detail: 'At least one impression' },
  { key: 'views', title: 'Listing views', detail: 'At least one online listing-page view' },
  { key: 'booked', title: 'First bookings', detail: 'Within 30 days' },
  { key: 'stayed', title: 'Completed first stays', detail: 'Followed through to the stay' },
  { key: 'reviewed', title: 'First reviewed stays', detail: 'Completed stay with one honest review' },
] as const;
const count = new Intl.NumberFormat('en-US');
const share = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

export function MarketFunnel({ scenario, select }: { scenario: MarketScenario; select: (scenario: MarketScenario) => void }) {
  return (
    <section className="surface cohort-card" aria-labelledby="funnel-title">
      <div className="flex gap-3"><span className="section-icon"><Filter size={21} aria-hidden="true" /></span><div><p className="eyebrow listing-kicker">DIAGNOSE BEFORE SUBSIDIZING</p><h2 id="funnel-title">The eligible listing funnel</h2><p className="muted mt-1 text-sm">Choose a fictional market scenario to see where listings drop off. Each stage counts listings once, not total events.</p></div></div>
      <fieldset className="my-4" aria-describedby="market-source-note">
        <legend className="mb-2 text-sm font-extrabold">Market scenario</legend>
        <div className="flex flex-wrap gap-2">{marketScenarios.map(option => <Button key={option.id} variant="outline" className="persona-button whitespace-normal" aria-pressed={scenario.id === option.id} onClick={() => select(option)}>{option.name} · {count.format(option.eligible)} listings</Button>)}</div>
        <p id="market-source-note" className="muted mt-2 text-xs">Illustrative counts, not Hipcamp data. Switching scenarios resets the calculator to that scenario’s starting cohort and 30-day booking rate. Live source: not connected.</p>
      </fieldset>
      <div aria-live="polite">
        <p className="text-sm font-extrabold">{scenario.name} scenario · {count.format(scenario.eligible)} gate-passing listings</p>
        <ol className="mt-2 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">{stages.map(({ key, title, detail }, index) => {
          const value = scenario[key];
          const previousStage = stages[index - 1];
          const previous = previousStage ? scenario[previousStage.key] : scenario.eligible;
          return <li key={key} className="rounded-xl border border-[var(--line)] p-3 text-sm"><h3 className="font-extrabold">{title}</h3><p className="my-1 text-xl font-extrabold text-[var(--forest)]">{count.format(value)} <span className="muted text-xs font-bold">· {share.format(value / scenario.eligible)} of cohort</span></p><p className="muted text-xs">{detail}</p>{index > 0 && <p className="muted mt-1 text-xs">{share.format(value / previous)} of previous step</p>}</li>;
        })}</ol>
      </div>
      <p className="muted mt-2 text-xs">One honest review after a completed stay is enough for a listing to count as reviewed. The review baseline is the share of eligible listings that reach that milestone, not one review across the market.</p>
      <aside className="credit-banner"><div><h3>Order of bets</h3><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm"><li>Gate and coaching: help listings pass the readiness checks.</li><li>Match: add fitting ready listings to existing emails and saved-search alerts.</li><li><strong>Incentive — first to cut:</strong> Consider it only if listing views are healthy but bookings are weak. Compare all-in totals and check availability, amenity fit, and trust; test one offer only if price appears to be the barrier.</li></ol></div></aside>
    </section>
  );
}
