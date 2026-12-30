import Link from "next/link";
import { PhoneLink } from "@/components/PhoneLink";
import { SITE } from "@/lib/site";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-navy p-3 md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
        <PhoneLink className="tap-target inline-flex items-center justify-center rounded-md bg-signal px-3 text-sm font-semibold text-white hover:bg-signal-hover">
          {`Call ${SITE.phoneDisplay}`}
        </PhoneLink>
        <Link
          href="/appointment/"
          className="tap-target inline-flex items-center justify-center rounded-md bg-amber px-3 text-sm font-semibold text-navy hover:brightness-95"
        >
          Request Appointment
        </Link>
      </div>
    </div>
  );
}
