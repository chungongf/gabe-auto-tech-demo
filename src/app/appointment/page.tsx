import type { Metadata } from "next";
import { AppointmentForm } from "@/components/AppointmentForm";
import { PhoneLink } from "@/components/PhoneLink";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Appointment | Gabe Auto Tech | Auto Repair in Apopka, FL",
  description: SITE.description,
};

export default function AppointmentPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-signal">
        Client-side demonstration form
      </p>
      <h1 className="mt-2 font-heading text-4xl font-bold text-navy">Request an appointment</h1>
      <p className="mt-3 text-base leading-7 text-muted">
        Share your name, phone, vehicle, and the concern. After you submit, this page shows a
        confirmation summary. Nothing is sent to a server. To reach the shop, call{" "}
        <PhoneLink className="font-semibold text-signal hover:text-signal-hover">
          {SITE.phoneDisplay}
        </PhoneLink>
        .
      </p>
      <div className="mt-6">
        <AppointmentForm
          variant="full"
          heading="Appointment details"
          intro="Required fields are checked in the browser. Email is optional."
        />
      </div>
    </main>
  );
}
