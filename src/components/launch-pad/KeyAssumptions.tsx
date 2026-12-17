import { createContext, useContext, useRef, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { assumptions } from './assumptions';

export const AssumptionsEditors = createContext<ReactNode>(null);

const badgeClass = { Brief: 'status-good', Arithmetic: 'status-neutral', Assumed: 'status-warn', 'Not provided': 'status-neutral' };

export function KeyAssumptions() {
  const editors = useContext(AssumptionsEditors);
  const title = useRef<HTMLHeadingElement>(null);

  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline" className="lp-button secondary shrink-0">Key Assumptions</Button></DialogTrigger>
      <DialogContent className="launch block max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-4xl overflow-y-auto rounded-2xl border-[var(--line)] p-4 sm:rounded-2xl sm:p-6" onOpenAutoFocus={event => { event.preventDefault(); title.current?.focus({ preventScroll: true }); }}>
        <DialogHeader className="mb-4 pr-8 text-left">
          <DialogTitle ref={title} tabIndex={-1} className="text-2xl font-extrabold tracking-tight focus-visible:!outline-none">Key Assumptions</DialogTitle>
          <DialogDescription className="muted">Illustrative, not a forecast. Fictional data.</DialogDescription>
        </DialogHeader>
        <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--white)]" tabIndex={0} role="region" aria-label="Assumptions table">
          <table aria-label="Reference assumptions" className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-[var(--sage)]"><tr>{['Assumption', 'Value', 'Type', 'Note'].map(column => <th scope="col" key={column} className="px-3 py-2">{column}</th>)}</tr></thead>
            <tbody>{assumptions.map(row => <tr key={row.assumption} className="border-t border-[var(--line)] align-top">
              <th scope="row" className="px-3 py-2 font-bold">{row.assumption}</th>
              <td className="px-3 py-2">{typeof row.value === 'string' ? row.value : <ul>{row.value.map(value => <li key={value}>{value}</li>)}</ul>}</td>
              <td className="px-3 py-2"><span className={`status whitespace-nowrap ${badgeClass[row.type]}`}>{row.type}</span></td>
              <td className="muted px-3 py-2">{row.note}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <section className="mt-5 space-y-3" aria-label="Editable scenario inputs">
          <h3 className="text-lg font-extrabold">Editable scenario inputs</h3>
          <p className="muted text-sm">Edits update the prototype and are saved in this browser. They do not change the reference table.</p>
          {editors}
        </section>
      </DialogContent>
    </Dialog>
  );
}
