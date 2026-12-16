import { ArrowRight, Check, Route } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  { title: 'Needs coaching', narration: 'Start with the failed checks: Fern Hollow needs coaching before it can be matched to campers.' },
  { title: 'Fix the checks', narration: 'Apply the fictional fixes to clear the failed checks before sending any campers to the listing.' },
  { title: 'Passes the gate', narration: 'Passing the gate makes the listing eligible for a match alert; the recommended first test has no incentive.' },
  { title: 'Camper view', narration: 'Preview adding Fern Hollow to an existing saved-search alert for campers whose needs fit the campsite. Nothing is sent, and ranking stays unchanged.' },
  { title: 'Levers', narration: 'Look at nights added as well as bookings. Consider an incentive only if listing views are healthy but bookings are weak and price looks like the barrier.' },
  { title: 'Test plan', narration: 'Compare gate-passing test and holdout groups. Expand on completed, reviewed stays without worsening camper outcomes, not on listing count.' },
];

export function GuidedDemo({ step, ready, complete, next, restart }: { step: number; ready: boolean; complete: boolean; next: () => void; restart: () => void }) {
  return (
    <section className="surface mb-6 px-4 py-3.5 sm:px-5" aria-labelledby="guided-title">
      <div className="flex items-center justify-between gap-2">
        <h2 id="guided-title" className="flex items-center gap-2"><Route size={18} aria-hidden="true" /> Guided demo</h2>
        {!complete && <Button variant="ghost" onClick={restart} className="h-auto rounded-full px-3 py-1.5 text-xs font-bold text-[var(--green)] hover:bg-[var(--sage)] hover:text-[var(--forest)]">Reset example</Button>}
      </div>
      <ol aria-label="Walkthrough steps" className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {steps.map(({ title }, index) => <li key={title} aria-current={index === step && !complete ? 'step' : undefined} className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-bold ${index === step && !complete ? 'border-[var(--green)] bg-[var(--sage)] text-[var(--forest)]' : 'muted border-[var(--line)]'}`}>
          {index < step || complete ? <Check size={14} className="shrink-0" aria-hidden="true" /> : <span className="grid size-3.5 shrink-0 place-items-center" aria-hidden="true"><span className={`size-1.5 rounded-full ${index === step ? 'bg-[var(--green)]' : 'bg-[#727d71]'}`} /></span>}{title}
        </li>)}
      </ol>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap">
        <p className="muted text-sm" aria-live="polite">{complete ? 'Walkthrough complete: test readiness-based alerts before paying for demand.' : step === 0 && ready ? 'This saved listing already passes; reset the example to see it start in coaching.' : steps[step].narration}</p>
        <Button onClick={next} className="lp-button primary shrink-0">{complete ? 'Restart' : step === steps.length - 1 ? 'Finish' : 'Next'} {!complete && <ArrowRight size={15} aria-hidden="true" />}</Button>
      </div>
    </section>
  );
}
