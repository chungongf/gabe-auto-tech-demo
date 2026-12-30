import { SITE } from "@/lib/site";

export function DemoBanner() {
  return (
    <div className="bg-amber px-4 py-2 text-center text-[0.78rem] font-semibold leading-snug text-navy sm:text-sm">
      {SITE.demoBanner}
    </div>
  );
}
