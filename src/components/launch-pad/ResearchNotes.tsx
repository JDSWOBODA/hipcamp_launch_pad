export function ResearchNotes() {
  return (
    <details className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--white)] px-3 py-2.5 sm:px-4">
      <summary className="cursor-pointer text-sm font-extrabold">Research notes (public sources, not Hipcamp data)</summary>
      <div className="mt-3 space-y-3 border-t border-[var(--line)] pt-3 text-sm">
        <div>
          <h3 className="font-extrabold">What peers do for new listings (public pages; not verified in full)</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Airbnb: host-applied 20% discount on the next three bookings, ending at 3 reviews or 10 bookings. Airbnb's performance claims come from opt-in hosts, so treat them as selection-biased.</li>
            <li>Booking.com: New Property Deal, 20% off until the first 3 bookings or 90 days, plus a "New to Booking.com" label.</li>
            <li>Vrbo: Fast Start, a "New to Vrbo" badge for 90 days, imported review scores, an elevated position in sort and personal support.</li>
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold">What one working paper finds (Dendorfer and Seibel, Oct 2024; a simulation of Manhattan Airbnb, 2016 to 2019)</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Gains in the model come from widening the price gap between new and established listings, not from cutting new-listing prices alone.</li>
            <li>Discounting only no-review listings added little (about 0.4% to 0.5% of host revenue in the model) and weakened the incentive for new hosts to enter.</li>
            <li>The authors do not advocate the policy. Treat it as a prompt to test price later, not evidence it works.</li>
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold">How this shapes the plan</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>First test: readiness screener with coaching. No subsidy.</li>
            <li>If price looks like the barrier later: test a host-funded, opt-in new-listing discount as a separate arm, only after the listing passes the screener. Rewards never depend on a positive review.</li>
          </ul>
        </div>
      </div>
    </details>
  );
}
