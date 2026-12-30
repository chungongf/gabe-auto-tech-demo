import Link from "next/link";
import { PhoneLink } from "@/components/PhoneLink";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-heading text-4xl font-bold text-navy">Page not found</h1>
      <p className="mt-3 text-base leading-7 text-muted">
        That page is not part of this demonstration. Return home or call {SITE.phoneDisplay}.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="tap-target inline-flex items-center justify-center rounded-md bg-navy px-5 text-sm font-semibold text-white"
        >
          Back to home
        </Link>
        <PhoneLink className="tap-target inline-flex items-center justify-center rounded-md bg-signal px-5 text-sm font-semibold text-white hover:bg-signal-hover">
          {`Call ${SITE.phoneDisplay}`}
        </PhoneLink>
      </div>
    </main>
  );
}
