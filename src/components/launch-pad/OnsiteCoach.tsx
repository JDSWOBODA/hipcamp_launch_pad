import { MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { OnsiteScenario } from './onsiteScenario';

export function OnsiteCoach({ scenario, patch }: { scenario: OnsiteScenario; patch: (changes: Partial<OnsiteScenario>) => void }) {
  const { coachAnswerShown, comparableRange } = scenario;
  const { low, high } = comparableRange;
  const invalid = Number(low) < 0 || Number(high) < 0 || (low !== '' && high !== '' && Number(low) > Number(high));

  return (
    <section className="surface p-4 sm:p-5" aria-labelledby="onsite-coach-title">
      <h2 id="onsite-coach-title" className="flex items-center gap-2 text-xl font-extrabold"><MessageSquare size={20} aria-hidden="true" /> Ask the coach</h2>
      <p className="muted mt-1 text-base">Scripted example. In a pilot, AI drafts and a person reviews.</p>
      <Button variant="outline" className="lp-button secondary mt-3 whitespace-normal text-left" aria-controls="onsite-coach-answer" aria-expanded={coachAnswerShown} onClick={() => patch({ coachAnswerShown: true })}>How should I price my site?</Button>
      <div id="onsite-coach-answer" aria-live="polite">
        {coachAnswerShown && <div className="mt-3 rounded-xl bg-[var(--sage)] p-3 text-base">
          <p>Similar sites nearby are priced between ${!invalid && low !== '' ? low : 'X'} and ${!invalid && high !== '' ? high : 'Y'} a night. Your price is above that range, so consider testing it or explaining what makes your site different.</p>
          <p className="mt-2 font-bold">Drafted by AI, reviewed by a person before it is sent.</p>
          <p className="muted mt-1">Safety, legal and tax questions go to a person.</p>
        </div>}
      </div>
      {coachAnswerShown && <fieldset className="mt-3 min-w-0" aria-describedby="onsite-range-note">
        <legend className="text-base font-extrabold">Comparable-stay range</legend>
        <p id="onsite-range-note" className="muted text-sm">Illustrative range. Not Hipcamp data.</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {([{ id: 'low', label: 'Low ($)', placeholder: 'X' }, { id: 'high', label: 'High ($)', placeholder: 'Y' }] as const).map(({ id, label, placeholder }) => <label key={id} className="min-w-0 text-sm font-bold">{label}<Input className="lp-input !text-base" type="number" min="0" step="any" placeholder={placeholder} value={comparableRange[id]} aria-invalid={invalid || undefined} aria-describedby={invalid ? 'onsite-range-error' : undefined} onChange={event => patch({ comparableRange: { ...comparableRange, [id]: event.target.value } })} /></label>)}
        </div>
        {invalid && <p id="onsite-range-error" className="field-error" role="status">Use nonnegative amounts and keep the low amount at or below the high amount.</p>}
      </fieldset>}
    </section>
  );
}
