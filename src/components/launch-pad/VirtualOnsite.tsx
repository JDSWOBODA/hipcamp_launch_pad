import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Eye, FlaskConical, Info, RotateCcw, ShieldCheck, TentTree } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HostStop, CamperStop, DecisionStop } from './OnsiteStops';
import { initialScenario, readOnsiteScenario, saveOnsiteScenario, type OnsiteScenario } from './onsiteScenario';

const stops = [
  { label: 'Host', title: 'Readiness gate', icon: ShieldCheck },
  { label: 'Camper', title: 'Trust before reviews', icon: Eye },
  { label: 'Decision', title: 'Test plan', icon: FlaskConical },
] as const;

export function VirtualOnsite({ active, openFullPrototype }: { active: boolean; openFullPrototype: () => void }) {
  const [scenario, update] = useState(readOnsiteScenario);
  const heading = useRef<HTMLHeadingElement>(null);
  const tradeoffs = useRef<HTMLDetailsElement>(null);
  const decisionAsk = useRef<HTMLParagraphElement>(null);
  const { step, photosFixed, pricingFixed, decisionShown } = scenario;
  const ready = photosFixed && pricingFixed;

  const next = useCallback(() => {
    update(current => {
      if (!current.photosFixed || !current.pricingFixed) return current;
      if (current.step === 2) return current.decisionShown ? current : { ...current, decisionShown: true };
      return { ...current, step: current.step === 0 ? 1 : 2 };
    });
  }, []);
  const back = useCallback(() => {
    update(current => current.step === 0 ? current : { ...current, step: current.step === 2 ? 1 : 0, decisionShown: false });
  }, []);
  const reset = useCallback(() => {
    if (tradeoffs.current) tradeoffs.current.open = false;
    update(initialScenario);
  }, []);
  const patch = (changes: Partial<OnsiteScenario>) => update(current => ({ ...current, ...changes }));

  useEffect(() => { saveOnsiteScenario(scenario); }, [scenario]);
  useEffect(() => {
    if (!active) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [active, step]);
  useEffect(() => {
    if (active && step === 2 && decisionShown) decisionAsk.current?.scrollIntoView({ block: 'nearest' });
  }, [active, step, decisionShown]);
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.isComposing || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest('input, textarea, select'))) return;
      const action = event.key === 'ArrowRight' ? next : event.key === 'ArrowLeft' ? back : event.key.toLowerCase() === 'r' ? reset : null;
      if (action) { event.preventDefault(); action(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, next, back, reset]);

  return (
    <div className="launch onsite min-h-screen">
      <div className="site-top">
        <header className="site-header">
          <div className="lp-wrap flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3">
              <span className="brand-mark"><TentTree size={23} strokeWidth={1.8} aria-hidden="true" /></span>
              <span><span className="block text-[23px] font-extrabold leading-none tracking-tight">Hipcamp Launch Pad Beta</span><span className="brand-caption">MARKETPLACE LAB</span></span>
            </div>
            <Button variant="outline" className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white" onClick={openFullPrototype}>Full prototype <ArrowRight aria-hidden="true" /></Button>
          </div>
        </header>
        <div className="disclaimer"><Info size={15} aria-hidden="true" /> Concept prototype for a product exercise. Not Hipcamp data.</div>
      </div>
      <main className="lp-wrap pb-8 pt-4 sm:pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ol className="flex flex-wrap items-center gap-1.5" aria-label="Presentation stops">
            {stops.map(({ label, icon: Icon }, index) => <li key={label} aria-current={index === step ? 'step' : undefined} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-bold sm:px-4 sm:text-base ${index === step ? 'border-[var(--green)] bg-[var(--green)] text-white' : 'muted border-[var(--line)] bg-[var(--white)]'}`}><Icon size={16} aria-hidden="true" />{label}</li>)}
          </ol>
          <div className="flex flex-wrap items-center gap-3"><span className="text-sm font-extrabold sm:text-base" aria-live="polite">{step + 1} of 3</span><Button variant="outline" className="lp-button secondary" aria-keyshortcuts="R" onClick={reset}><RotateCcw aria-hidden="true" /> Reset scenario</Button></div>
        </div>
        <div className="mb-4 mt-4 sm:mt-5">
          <h1 ref={heading} tabIndex={-1} className="text-3xl font-extrabold tracking-tight focus-visible:!outline-none sm:text-5xl">{stops[step].title}</h1>
          <p className="muted mt-2 max-w-4xl text-base leading-snug sm:text-lg">Help ready listings earn a first booking within 30 days: gate readiness, coach hosts, and start without a subsidy.</p>
        </div>
        {step === 0 && <HostStop scenario={scenario} ready={ready} patch={patch} />}
        {step === 1 && <CamperStop scenario={scenario} patch={patch} />}
        {step === 2 && <DecisionStop scenario={scenario} patch={patch} />}
        <details ref={tradeoffs} className="surface mt-3 px-4 py-3 sm:px-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-base font-extrabold marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">Tradeoffs <ChevronDown size={19} aria-hidden="true" /></summary>
          <div className="mt-3 grid gap-4 border-t border-[var(--line)] pt-3 text-base md:grid-cols-3">
            <div><h2 className="font-extrabold">What this gives up</h2><p className="muted mt-1">Some live listings aren’t eligible for match alerts yet. Ranking is the bigger lever, and we aren’t pulling it first. We give up some reach.</p></div>
            <div><h2 className="font-extrabold">Risks to campers</h2><p className="muted mt-1">A listing that isn’t truly ready; wrong-fit campers; cancellations and no-shows.</p></div>
            <div><h2 className="font-extrabold">What we’re not doing</h2><p className="muted mt-1">No blanket boost, sitewide discount, sponsorship rollout, or rewards tied to positive reviews. Incentives are <strong>first to cut</strong>.</p></div>
          </div>
          <div className="mt-3 space-y-2 border-t border-[var(--line)] pt-3 text-base">
            <p><strong>AI risk:</strong> A wrong pricing or safety tip can mislead a host and hurt campers. A person reviews the first batch, and sensitive questions go to a person.</p>
            <p><strong>Automation:</strong> Start with simple rules plus AI-drafted tips that a person reviews. Automate only what proves useful.</p>
          </div>
          <p className="mt-3 rounded-xl bg-[var(--sage)] px-3 py-2 text-base">A founding-guest credit, if ever used, rewards a completed stay and an honest review, never a positive one.</p>
        </details>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {step > 0 && <Button variant="outline" className="lp-button secondary" aria-keyshortcuts="ArrowLeft" onClick={back}><ArrowLeft aria-hidden="true" /> Back</Button>}
            <p className="muted text-sm">Presenter keys: ← Back · → {step === 2 ? 'Reveal decision' : 'Next'} · R Reset</p>
          </div>
          {step < 2 ? <Button className="lp-button primary" disabled={!ready} aria-keyshortcuts="ArrowRight" onClick={next}>Next <ArrowRight aria-hidden="true" /></Button> : <Button className="lp-button primary whitespace-normal text-left" aria-keyshortcuts="ArrowRight" aria-expanded={decisionShown} aria-controls="onsite-decision-ask" onClick={next}>The decision I'm asking for <ArrowRight aria-hidden="true" /></Button>}
        </div>
        {step === 2 && <div id="onsite-decision-ask" aria-live="polite">{decisionShown && <p ref={decisionAsk} className="mt-3 rounded-2xl border border-[var(--green)] bg-[var(--sage)] px-4 py-3 text-lg font-extrabold sm:px-5 sm:text-2xl">Run a holdout test of the readiness gate and match alert, on gate-passing listings only. No subsidy yet.</p>}</div>}
      </main>
    </div>
  );
}
