import type { Metadata } from "next";
import Link from "next/link";
import { PhoneLink } from "@/components/PhoneLink";
import { SiteImage } from "@/components/SiteImage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Gabe Auto Tech | Auto Repair in Apopka, FL",
  description: SITE.description,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-signal">
        Independent shop in Apopka
      </p>
      <h1 className="mt-2 font-heading text-4xl font-bold text-navy">About Gabe Auto Tech</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
        Gabe Auto Tech is an independent auto repair shop at {SITE.addressFull}. This page describes
        the shop’s local setting and a diagnostic-first way of talking through vehicle concerns. It
        does not add history, staffing, or credentials that have not been confirmed with the owner.
      </p>

      <div className="mt-8 overflow-hidden rounded-2xl border border-steel/10">
        <SiteImage
          src="/images/about.webp"
          alt="Placeholder photograph of an independent auto repair building with open service bays"
          className="h-64 w-full object-cover sm:h-80"
          width={1400}
          height={788}
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        Placeholder imagery for this demonstration concept. It is not a photograph of the shop.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <section className="rounded-2xl border border-steel/10 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-navy">On S Orange Blossom Trail</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            The shop address is {SITE.addressLine} in Apopka. Drivers can use the contact page for
            directions, phone, and email.
          </p>
        </section>
        <section className="rounded-2xl border border-steel/10 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-navy">Local focus</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            This demonstration is written for drivers in Apopka and nearby Northwest Orange County
            communities. The service-area list remains to be confirmed with the owner.
          </p>
        </section>
        <section className="rounded-2xl border border-steel/10 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold text-navy">Diagnostic-first communication</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            The intended visit flow is simple: describe the concern, diagnose the vehicle, then
            review a clear repair plan before work begins.
          </p>
        </section>
      </div>

      <section className="mt-10 rounded-2xl bg-navy px-5 py-8 text-white">
        <h2 className="font-heading text-2xl font-bold">Questions about a vehicle?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
          Call {SITE.phoneDisplay} or send a demonstration appointment request. Hours and the full
          service list should be confirmed with the owner.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <PhoneLink className="tap-target inline-flex items-center justify-center rounded-md bg-signal px-5 text-sm font-semibold text-white hover:bg-signal-hover">
            {`Call ${SITE.phoneDisplay}`}
          </PhoneLink>
          <Link
            href="/appointment/"
            className="tap-target inline-flex items-center justify-center rounded-md bg-amber px-5 text-sm font-semibold text-navy"
          >
            Request Appointment
          </Link>
        </div>
      </section>
    </main>
  );
}
