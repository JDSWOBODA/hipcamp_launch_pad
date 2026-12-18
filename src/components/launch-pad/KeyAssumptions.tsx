import { createContext, useContext, useId, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { assumptions, calculatorDefaults, isPlanningValue, timingAndCostDefaults } from './assumptions';
import { marketScenarios } from './MarketFunnel';
import { ResearchNotes } from './ResearchNotes';
import { saveScenarioDrafts, useScenarioDraft } from './useScenarioDraft';

export const AssumptionsEditors = createContext<{ editors: ReactNode; marketScenario: typeof marketScenarios[number] }>({ editors: null, marketScenario: marketScenarios[0] });

const badgeClass = { Brief: 'status-good', Arithmetic: 'status-neutral', Assumed: 'status-warn', 'Not provided': 'status-neutral' };

export function KeyAssumptions() {
  const { editors, marketScenario } = useContext(AssumptionsEditors);
  const title = useRef<HTMLHeadingElement>(null);
  const fieldId = useId();
  const [saveFailed, setSaveFailed] = useState(false);
  const [timingAndCost, setTimingAndCost] = useScenarioDraft('timing-and-cost', timingAndCostDefaults);
  const [calculator, setCalculator] = useScenarioDraft(`calculator:${marketScenario.id}`, calculatorDefaults(marketScenario.eligible));
  const values = { ...timingAndCost, costPercent: calculator.costPercent };
  const hasInvalidValue = Object.entries(values).some(([field, value]) => value !== '' && !isPlanningValue(value, field === 'costPercent' ? 100 : undefined));

  return (
    <Dialog onOpenChange={() => setSaveFailed(false)}>
      <DialogTrigger asChild><Button variant="outline" className="lp-button secondary shrink-0">Key Assumptions</Button></DialogTrigger>
      <DialogContent className="launch block max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-4xl overflow-y-auto rounded-2xl border-[var(--line)] p-4 sm:rounded-2xl sm:p-6" onOpenAutoFocus={event => { event.preventDefault(); title.current?.focus({ preventScroll: true }); }}>
        <DialogHeader className="mb-4 pr-8 text-left">
          <DialogTitle ref={title} tabIndex={-1} className="text-2xl font-extrabold tracking-tight focus-visible:!outline-none">Key Assumptions</DialogTitle>
          <DialogDescription className="muted">Illustrative, not a forecast. Fictional data.</DialogDescription>
        </DialogHeader>
        <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--white)]" tabIndex={0} role="region" aria-label="Assumptions table">
          <table aria-label="Key assumptions and planning inputs" className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-[var(--sage)]"><tr>{['Assumption', 'Value', 'Type', 'Note'].map(column => <th scope="col" key={column} className="px-3 py-2">{column}</th>)}</tr></thead>
            <tbody>{assumptions.map(row => {
              let type: keyof typeof badgeClass;
              let valueCell: ReactNode;
              if ('field' in row) {
                const { field, unit } = row;
                const value = values[field];
                const max = field === 'costPercent' ? 100 : undefined;
                const valid = isPlanningValue(value, max);
                const invalid = value !== '' && !valid;
                const errorId = `${fieldId}-${field}-error`;
                type = valid ? 'Assumed' : 'Not provided';
                valueCell = <label className="block min-w-28">
                  <span className="mb-1 block text-xs font-bold"><span className="sr-only">{row.assumption} </span>{unit}</span>
                  <Input className="lp-input" type="number" min={0} max={max} step="any" placeholder="—" value={value} aria-invalid={invalid || undefined} aria-describedby={invalid ? errorId : undefined} onChange={event => {
                    const next = event.target.value;
                    if (field === 'costPercent') setCalculator(current => ({ ...current, costPercent: next }));
                    else setTimingAndCost(current => ({ ...current, [field]: next }));
                  }} />
                  {invalid && <span id={errorId} className="field-error">{max === undefined ? 'Enter a nonnegative number.' : 'Enter a percentage from 0 to 100.'}</span>}
                </label>;
              } else {
                type = row.type;
                valueCell = typeof row.value === 'string' ? row.value : <ul>{row.value.map(value => <li key={value}>{value}</li>)}</ul>;
              }
              return <tr key={row.assumption} className="border-t border-[var(--line)] align-top">
                <th scope="row" className="px-3 py-2 font-bold">{row.assumption}</th>
                <td className="px-3 py-2">{valueCell}</td>
                <td className="px-3 py-2"><span className={`status whitespace-nowrap ${badgeClass[type]}`}>{type}</span></td>
                <td className="muted px-3 py-2">{row.note}</td>
              </tr>;
            })}</tbody>
          </table>
        </div>
        <ResearchNotes />
        <section className="mt-5 space-y-3" aria-label="Editable scenario inputs">
          <h3 className="text-lg font-extrabold">Editable scenario inputs</h3>
          <p className="muted text-sm">Edits update the prototype and are saved in this browser. The brief figures and arithmetic stay fixed.</p>
          {editors}
        </section>
        <footer className="sticky -bottom-4 -mx-4 -mb-4 mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--line)] bg-[var(--paper)] px-4 py-3 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6">
          {saveFailed && <p role="alert" className="text-sm font-bold text-[var(--warn)]">Couldn’t save to this browser. Your edits are still available until you reload or close the page.</p>}
          <DialogClose asChild>
            <Button type="button" className="lp-button primary" disabled={hasInvalidValue} onClick={event => {
              if (saveScenarioDrafts()) return;
              event.preventDefault();
              setSaveFailed(true);
            }}>Save Assumptions</Button>
          </DialogClose>
        </footer>
      </DialogContent>
    </Dialog>
  );
}
