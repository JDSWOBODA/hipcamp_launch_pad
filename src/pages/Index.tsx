import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChartNoAxesCombined, Compass, Eye, Info, ShieldCheck, Sparkles, TentTree } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Gate, gateChecks } from '@/components/launch-pad/Gate';
import { Camper } from '@/components/launch-pad/Camper';
import { Cohort } from '@/components/launch-pad/Cohort';
import { incentiveOptions, type ListingIncentive } from '@/components/launch-pad/incentives';

const sections = {
  gate: { title: 'Quality & readiness gate', label: 'HOST READINESS', description: 'Help good new listings earn a first booking within 30 days, without lowering the bar for campers. The gate decides who gets a boost.' },
  camper: { title: 'Trust before reviews', label: 'CAMPER EXPERIENCE', description: 'Give campers enough confidence to book a new listing before the first guest has left a review.' },
  cohort: { title: 'Cohort & levers', label: 'DECISION MODEL', description: 'Start with what the brief tells us, then test what would need to be true for an incentive to pay off.' },
};

const readinessKey = 'launch-pad:fern-hollow:readiness';
const defaultReadiness = {
  photos: { actual: '3', minimum: '5' },
  incentive: 'None' as ListingIncentive,
  checks: { description: true, toilet: true, privacy: true, response: true, calendar: true, pricing: false } as Record<string, boolean>,
};

export default function Index() {
  const gateTab = useRef<HTMLButtonElement>(null);
  const camperTab = useRef<HTMLButtonElement>(null);
  const [tab, setTab] = useState<keyof typeof sections>('gate');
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
  const photoReady = photos.actual !== '' && Number.isSafeInteger(actual) && Number.isSafeInteger(minimum) && minimum >= 1 && actual >= minimum;
  const readiness = { ...checks, photos: photoReady };
  const ready = gateChecks.every(({ id }) => readiness[id]);
  const section = sections[tab];

  return (
    <Tabs value={tab} onValueChange={(value) => setTab(value as keyof typeof sections)} className="launch min-h-screen">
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
            </TabsList>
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
            <svg className="contour" viewBox="0 0 180 150" fill="none" aria-hidden="true"><g stroke="currentColor"><path d="M182 12C126-11 96 18 103 53c6 30-24 30-37 49s-9 40 17 52"/><path d="M182 23c-45-22-77 0-69 31 7 32-23 40-36 56s-6 35 17 43"/><path d="M183 35c-38-21-63-3-58 22 6 35-23 48-34 60s-5 28 15 36"/><path d="M184 47c-30-19-52-5-48 17 6 32-24 51-31 59-9 10-3 23 12 30"/><path d="M186 60c-27-18-40-5-39 12 5 28-23 51-30 57-9 9 1 20 13 23"/><path d="M188 73c-22-15-32-3-31 10 2 22-17 42-26 50-10 8 1 17 13 18"/></g></svg>
            <p className="eyebrow flex items-center gap-2"><Compass size={17} aria-hidden="true" /> THE NORTH STAR</p>
            <p className="north-title">The first honest review</p>
            <div className="north-flow"><span>First booking</span><ArrowRight size={13} aria-hidden="true"/><span>Completed stay</span><ArrowRight size={13} aria-hidden="true"/><span>Review</span></div>
          </aside>
        </section>
        <TabsContent value="gate" className="lp-panel"><Gate readiness={readiness} ready={ready} incentive={incentive} selectIncentive={(nextIncentive) => setDraft(current => ({ ...current, incentive: nextIncentive }))} photos={photos} setPhotos={(nextPhotos) => setDraft(current => ({ ...current, photos: nextPhotos }))} toggle={(id) => setDraft(current => ({ ...current, checks: { ...current.checks, [id]: !current.checks[id] } }))} preview={() => { setTab('camper'); camperTab.current?.focus(); }} /></TabsContent>
        <TabsContent value="camper" forceMount hidden={tab !== 'camper'} className="lp-panel"><Camper ready={ready} incentive={ready ? incentive : 'None'} goToGate={() => { setTab('gate'); gateTab.current?.focus(); }} /></TabsContent>
        <TabsContent value="cohort" forceMount hidden={tab !== 'cohort'} className="lp-panel"><Cohort /></TabsContent>
        <footer className="lp-footer"><span className="flex items-center gap-2"><TentTree size={15} aria-hidden="true"/> Hipcamp Launch Pad Beta · Product exercise</span><span className="flex items-center gap-2"><Sparkles size={14} aria-hidden="true" /> Fictional listings and scenarios</span></footer>
      </main>
    </Tabs>
  );
}
