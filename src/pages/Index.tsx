import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChartNoAxesCombined, Compass, Eye, FlaskConical, Info, ShieldCheck, Sparkles, TentTree } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Gate, gateChecks } from '@/components/launch-pad/Gate';
import { Camper } from '@/components/launch-pad/Camper';
import { Calculator, Cohort } from '@/components/launch-pad/Cohort';
import { marketScenarios } from '@/components/launch-pad/MarketFunnel';
import { AssumptionsEditors } from '@/components/launch-pad/KeyAssumptions';
import { GuardrailScenario } from '@/components/launch-pad/GuardrailScenario';
import { TestSize } from '@/components/launch-pad/TestSize';
import { TestPlan } from '@/components/launch-pad/TestPlan';
import { GuidedDemo } from '@/components/launch-pad/GuidedDemo';
import { Button } from '@/components/ui/button';
import { incentiveOptions, type ListingIncentive } from '@/components/launch-pad/incentives';
import { listingPhotoMinimum, recommendedPhotoMinimum } from '@/components/launch-pad/photoReadiness';

const sections = {
  gate: { title: 'Quality & readiness gate', label: 'HOST READINESS', description: 'Help new listings pass the readiness checks, then match ready listings with campers who already showed interest in the area.' },
  camper: { title: 'Trust before reviews', label: 'CAMPER EXPERIENCE', description: 'See what campers can learn before reviews exist, and preview a match in an existing alert without changing ranking or offering a subsidy.' },
  cohort: { title: 'Cohort & levers', label: 'DECISION MODEL', description: 'Use the funnel to find where campers drop off. Model bookings and net nights together, and consider an incentive only if the evidence points to price.' },
  test: { title: 'Test plan', label: 'EXPERIMENT DESIGN', description: 'Compare gate-passing listings with and without the match addition in existing alerts. Start without a subsidy and expand on completed, reviewed stays without harming campers.' },
};

const readinessKey = 'launch-pad:fern-hollow:readiness';
const defaultReadiness = {
  photos: { actual: String(listingPhotoMinimum), minimum: String(recommendedPhotoMinimum) },
  incentive: 'None' as ListingIncentive,
  checks: { description: true, toilet: true, privacy: true, response: true, calendar: true, pricing: false } as Record<string, boolean>,
};

export default function Index() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const gateTab = useRef<HTMLButtonElement>(null);
  const camperTab = useRef<HTMLButtonElement>(null);
  const [tab, setTab] = useState<keyof typeof sections>('gate');
  const [demoStep, setDemoStep] = useState(0);
  const [demoComplete, setDemoComplete] = useState(false);
  const [matchEnabled, setMatchEnabled] = useState(false);
  const [marketScenario, setMarketScenario] = useState<typeof marketScenarios[number]>(marketScenarios[0]);
  const [draft, setDraft] = useState((): typeof defaultReadiness => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(readinessKey) ?? 'null');
      if (typeof saved?.photos?.actual === 'string' && typeof saved?.photos?.minimum === 'string' &&
        Object.keys(defaultReadiness.checks).every(id => typeof saved.checks?.[id] === 'boolean')) {
        const incentive = incentiveOptions.find(({ name }) => name === saved.incentive)?.name ?? 'None';
        return { photos: saved.photos, checks: saved.checks, incentive };
      }
    } catch {
      // Storage can be unavailable in a restricted preview.
    }
    return defaultReadiness;
  });
  useEffect(() => {
    try {
      sessionStorage.setItem(readinessKey, JSON.stringify(draft));
    } catch {
      // The checklist still works in memory when storage is unavailable.
    }
  }, [draft]);

  const { photos, checks, incentive } = draft;
  const actual = Number(photos.actual);
  const minimum = Number(photos.minimum);
  const photoReady = photos.actual !== '' && Number.isSafeInteger(actual) && Number.isSafeInteger(minimum) && minimum >= listingPhotoMinimum && actual >= minimum;
  const readiness = { ...checks, photos: photoReady };
  const ready = gateChecks.every(({ id }) => readiness[id]);
  const section = sections[tab];

  function restartDemo() {
    setDraft(defaultReadiness);
    setMatchEnabled(false);
    setDemoComplete(false);
    setDemoStep(0);
    setTab('gate');
  }

  function advanceDemo() {
    if (demoComplete) {
      restartDemo();
      return;
    }
    if (demoStep === 5) {
      setDemoComplete(true);
      return;
    }
    const nextStep = demoStep + 1;
    if (nextStep === 2 && !ready) {
      setDraft(current => {
        const required = Number(current.photos.minimum);
        const minimum = Number.isSafeInteger(required) && required >= listingPhotoMinimum ? current.photos.minimum : defaultReadiness.photos.minimum;
        const uploaded = Number(current.photos.actual);
        const actual = Number.isSafeInteger(uploaded) && uploaded >= Number(minimum) ? current.photos.actual : minimum;
        const checks = Object.fromEntries(gateChecks.filter(({ id }) => id !== 'photos').map(({ id }) => [id, true]));
        return { ...current, photos: { actual, minimum }, checks };
      });
    }
    if (nextStep === 3) setMatchEnabled(true);
    const demoTabs = ['gate', 'gate', 'gate', 'camper', 'cohort', 'test'] as const;
    setTab(demoTabs[nextStep]);
    setDemoStep(nextStep);
  }

  return (
    <Tabs value={tab} onValueChange={(value) => setTab(value as keyof typeof sections)} className="launch min-h-screen">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" />
      <div className="site-top">
        <header className="site-header">
          <div className="lp-wrap header-inner">
            <div className="flex items-center gap-3">
              <span className="brand-mark"><TentTree size={23} strokeWidth={1.8} aria-hidden="true" /></span>
              <span><span className="block text-[23px] font-extrabold leading-none tracking-tight">Hipcamp Launch Pad Beta</span><span className="brand-caption">MARKETPLACE LAB</span></span>
            </div>
            <TabsList aria-label="Prototype sections" className="lp-tabs">
              <TabsTrigger ref={gateTab} value="gate"><ShieldCheck size={16} aria-hidden="true" /><span>Readiness gate</span></TabsTrigger>
              <TabsTrigger ref={camperTab} value="camper"><Eye size={16} aria-hidden="true" /><span>Camper view</span></TabsTrigger>
              <TabsTrigger value="cohort"><ChartNoAxesCombined size={16} aria-hidden="true" /><span>Cohort & levers</span></TabsTrigger>
              <TabsTrigger value="test"><FlaskConical size={16} aria-hidden="true" /><span>Test plan</span></TabsTrigger>
            </TabsList>
            <Button asChild variant="outline" className="self-start rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white lg:self-center"><Link to="/virtual-onsite">Virtual onsite</Link></Button>
          </div>
        </header>
        <div className="disclaimer"><Info size={15} aria-hidden="true" /> Concept prototype for a product exercise. Not Hipcamp data.</div>
      </div>
      <main className="lp-wrap main-space">
        <section className="intro" aria-labelledby="screen-title">
          <div>
            <p className="eyebrow intro-label"><span /> THE COLD START PROJECT <span className="separator" /> {section.label}</p>
            <h1 id="screen-title">{section.title}</h1>
            <p className="intro-copy">{section.description}</p>
          </div>
          <aside className="north-card">
            <img className="north-photo" src={`${import.meta.env.BASE_URL}assets/pinewater-lakeshore.png`} alt="" decoding="async" fetchPriority="high" />
            <div className="north-caption">
              <p className="eyebrow flex items-center gap-2"><Compass size={17} aria-hidden="true" /> THE NORTH STAR</p>
              <p className="north-title">The first completed reviewed stay</p>
              <div className="north-flow"><span>First booking</span><ArrowRight size={13} aria-hidden="true"/><span>Completed stay</span><ArrowRight size={13} aria-hidden="true"/><span>Honest review</span></div>
            </div>
          </aside>
        </section>
        <GuidedDemo step={demoStep} ready={ready} complete={demoComplete} next={advanceDemo} restart={restartDemo} />
        <TabsContent value="gate" className="lp-panel"><Gate readiness={readiness} ready={ready} incentive={incentive} selectIncentive={(nextIncentive) => setDraft(current => ({ ...current, incentive: nextIncentive }))} photos={photos} setPhotos={(nextPhotos) => setDraft(current => ({ ...current, photos: nextPhotos }))} toggle={(id) => setDraft(current => ({ ...current, checks: { ...current.checks, [id]: !current.checks[id] } }))} preview={() => { setTab('camper'); camperTab.current?.focus(); }} /></TabsContent>
        <TabsContent value="camper" forceMount hidden={tab !== 'camper'} className="lp-panel"><Camper ready={ready} incentive={ready ? incentive : 'None'} matchEnabled={matchEnabled} setMatchEnabled={setMatchEnabled} goToGate={() => { setTab('gate'); gateTab.current?.focus(); }} /></TabsContent>
        <AssumptionsEditors.Provider value={{ marketScenario, editors: <><Calculator editor scenario={marketScenario} /><TestSize editor /><GuardrailScenario editor /></> }}>
          <TabsContent value="cohort" forceMount hidden={tab !== 'cohort'} className="lp-panel"><Cohort scenario={marketScenario} select={setMarketScenario} /></TabsContent>
          <TabsContent value="test" forceMount hidden={tab !== 'test'} className="lp-panel"><TestPlan /></TabsContent>
        </AssumptionsEditors.Provider>
        <footer className="lp-footer"><span className="flex items-center gap-2"><TentTree size={15} aria-hidden="true"/> Hipcamp Launch Pad Beta · Product exercise</span><span className="flex items-center gap-2"><Sparkles size={14} aria-hidden="true" /> Fictional listings · AI-generated imagery</span></footer>
      </main>
    </Tabs>
  );
}
