import Link from "next/link";
import { AppointmentForm } from "@/components/AppointmentForm";
import { PhoneLink } from "@/components/PhoneLink";
import { ServiceAreaStrip } from "@/components/ServiceAreaStrip";
import { SiteImage } from "@/components/SiteImage";
import { SERVICES, SITE } from "@/lib/site";

const STEPS = [
  {
    step: "01",
    title: "Call or request",
    body: "Call the shop or use the demonstration form to share the vehicle and the concern.",
  },
  {
    step: "02",
    title: "Diagnose",
    body: "The visit starts with diagnostics so the actual issue is identified before parts are discussed.",
  },
  {
    step: "03",
    title: "Clear repair plan before work",
    body: "You get a plain-language plan of the recommended work before repairs begin.",
  },
] as const;

export default function HomePage() {
  return (
    <main>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:py-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber">
              Independent shop · Apopka, FL
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight sm:text-5xl">
              Honest Auto Repair in Apopka, FL
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              Dependable diagnostics, maintenance and repairs at {SITE.addressLine},{" "}
              {SITE.cityStateZip}.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/appointment/"
                className="tap-target inline-flex items-center justify-center rounded-md bg-signal px-5 text-base font-semibold text-white hover:bg-signal-hover"
              >
                Request Appointment
              </Link>
              <PhoneLink className="tap-target inline-flex items-center justify-center rounded-md border border-white/25 px-5 text-base font-semibold text-white hover:bg-white/10">
                {`Call ${SITE.phoneDisplay}`}
              </PhoneLink>
            </div>
            <div className="mt-6 hidden overflow-hidden rounded-2xl border border-white/10 lg:block">
              <SiteImage
                src="/images/hero.webp"
                alt="Placeholder photograph of a vehicle raised on a lift in a repair bay"
                className="h-52 w-full object-cover"
                width={1600}
                height={900}
                priority
              />
            </div>
          </div>
          <div id="request">
            <AppointmentForm
              variant="hero"
              heading="Request an appointment"
              intro="Share the vehicle and the concern. This demonstration form stays on your device and does not send a message to the shop."
            />
          </div>
        </div>
      </section>

      <section className="px-4 pt-6 lg:hidden">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-steel/10">
          <SiteImage
            src="/images/hero.webp"
            alt="Placeholder photograph of a vehicle raised on a lift in a repair bay"
            className="h-44 w-full object-cover"
            width={1600}
            height={900}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-signal">
              {SITE.servicesLabel}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy">Services preview</h2>
          </div>
          <Link
            href="/services/"
            className="tap-target inline-flex items-center text-sm font-semibold text-signal hover:text-signal-hover"
          >
            View all sample services
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="overflow-hidden rounded-2xl border border-steel/10 bg-white shadow-sm"
            >
              <SiteImage
                src={service.image}
                alt={service.imageAlt}
                className="h-36 w-full object-cover"
                width={900}
                height={676}
              />
              <div className="p-4">
                <h3 className="font-heading text-lg font-bold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{service.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-navy">How a visit works</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            A simple three-step path for this demonstration concept: reach the shop, diagnose the
            concern, then review a clear repair plan before work.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((item) => (
              <li key={item.step} className="rounded-2xl border border-steel/10 bg-offwhite p-5">
                <p className="font-heading text-sm font-bold text-amber">{item.step}</p>
                <h3 className="mt-2 font-heading text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ServiceAreaStrip />

      <section className="px-4 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 rounded-2xl bg-navy px-5 py-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold">Need the shop to look at a vehicle?</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
              Call {SITE.phoneDisplay} or send a demonstration appointment request. Confirm hours
              and availability directly with the shop.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/appointment/"
              className="tap-target inline-flex items-center justify-center rounded-md bg-signal px-5 text-sm font-semibold text-white hover:bg-signal-hover"
            >
              Request Appointment
            </Link>
            <PhoneLink className="tap-target inline-flex items-center justify-center rounded-md bg-amber px-5 text-sm font-semibold text-navy">
              {`Call ${SITE.phoneDisplay}`}
            </PhoneLink>
          </div>
        </div>
      </section>
    </main>
  );
}
