import { SAMPLE_HOURS, SITE } from "@/lib/site";

export function HoursCard() {
  return (
    <section className="rounded-2xl border border-steel/10 bg-white p-5 shadow-sm">
      <p className="inline-flex rounded-full bg-amber/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
        {SITE.hoursLabel}
      </p>
      <h2 className="mt-3 font-heading text-xl font-bold text-navy">Shop hours</h2>
      <p className="mt-2 text-sm text-muted">
        These hours are placeholders for the demonstration and should be confirmed with the owner.
      </p>
      <dl className="mt-4 divide-y divide-steel/10">
        {SAMPLE_HOURS.map((row) => (
          <div key={row.day} className="flex items-center justify-between gap-4 py-2 text-sm">
            <dt className="font-medium text-charcoal">{row.day}</dt>
            <dd className="text-muted">{row.hours}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
