import type { Metadata } from "next";
import Link from "next/link";
import { PhoneLink } from "@/components/PhoneLink";
import { SiteImage } from "@/components/SiteImage";
import { SERVICES, SITE, WARNING_SIGNS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services | Gabe Auto Tech | Auto Repair in Apopka, FL",
  description: SITE.description,
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-signal">
        {SITE.servicesLabel}
      </p>
      <h1 className="mt-2 font-heading text-4xl font-bold text-navy">Auto repair services</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
        This sample list shows the kinds of work a neighborhood shop may discuss with drivers in
        Apopka. Confirm the actual services with the owner before treating any item as official.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {SERVICES.map((service) => (
          <article
            key={service.slug}
            className="overflow-hidden rounded-2xl border border-steel/10 bg-white shadow-sm"
          >
            <SiteImage
              src={service.image}
              alt={service.imageAlt}
              className="h-48 w-full object-cover"
              width={900}
              height={676}
            />
            <div className="p-5">
              <h2 className="font-heading text-2xl font-bold text-navy">{service.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{service.summary}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-steel/10 bg-white p-5 shadow-sm">
        <h2 className="font-heading text-2xl font-bold text-navy">Warning signs worth a call</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          These are general driving concerns, not a diagnosis. If something feels unsafe, call the
          shop at {SITE.phoneDisplay}.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {WARNING_SIGNS.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl bg-offwhite px-4 py-3 text-sm leading-6">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-2xl bg-navy px-5 py-8 text-white">
        <h2 className="font-heading text-2xl font-bold">Ready to talk through a concern?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
          Use the contact page for shop details, or call {SITE.phoneDisplay} to speak with the shop
          directly.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact/"
            className="tap-target inline-flex items-center justify-center rounded-md bg-signal px-5 text-sm font-semibold text-white hover:bg-signal-hover"
          >
            Contact the shop
          </Link>
          <PhoneLink className="tap-target inline-flex items-center justify-center rounded-md border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10">
            {`Call ${SITE.phoneDisplay}`}
          </PhoneLink>
        </div>
      </section>
    </main>
  );
}
