import type { Metadata } from "next";
import { AppointmentForm } from "@/components/AppointmentForm";
import { HoursCard } from "@/components/HoursCard";
import { PhoneLink } from "@/components/PhoneLink";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Gabe Auto Tech | Auto Repair in Apopka, FL",
  description: SITE.description,
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-signal">Shop contact</p>
      <h1 className="mt-2 font-heading text-4xl font-bold text-navy">Contact Gabe Auto Tech</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
        Call, email, or visit {SITE.addressFull}. The form on this page is a demonstration only and
        does not send a message to the shop.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-steel/10 bg-white p-5 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-navy">Reach the shop</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-navy">Phone</dt>
                <dd className="mt-1">
                  <PhoneLink className="tap-target inline-flex items-center font-semibold text-signal hover:text-signal-hover">
                    {SITE.phoneDisplay}
                  </PhoneLink>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="tap-target inline-flex items-center text-charcoal hover:text-signal"
                  >
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Address</dt>
                <dd className="mt-1 leading-6 text-muted">
                  {SITE.addressLine}
                  <br />
                  {SITE.cityStateZip}
                </dd>
              </div>
            </dl>
            <a
              href={SITE.mapsDirections}
              className="tap-target mt-5 inline-flex items-center rounded-md bg-navy px-4 text-sm font-semibold text-white hover:bg-steel"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions in Google Maps
            </a>
          </section>
          <HoursCard />
        </div>

        <div className="space-y-5">
          <section className="overflow-hidden rounded-2xl border border-steel/10 bg-white shadow-sm">
            <iframe
              title="Map showing 2441 S Orange Blossom Trail, Apopka, FL 32703"
              src={SITE.mapsEmbed}
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>
          <AppointmentForm
            variant="short"
            heading="Send a short request"
            intro="Name, phone, vehicle, problem, and preferred time. This form stays in your browser."
          />
        </div>
      </div>
    </main>
  );
}
