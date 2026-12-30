import { SERVICE_AREA, SITE } from "@/lib/site";

export function ServiceAreaStrip() {
  return (
    <section className="bg-steel px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber">
          {SITE.serviceAreaLabel}
        </p>
        <h2 className="mt-2 font-heading text-2xl font-bold">Communities around Apopka</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
          This demonstration lists nearby communities as a starting point. Confirm the actual
          service area with the shop before treating this list as official.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {SERVICE_AREA.map((place) => (
            <li
              key={place}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm"
            >
              {place}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
