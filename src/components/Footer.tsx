import Link from "next/link";
import { PhoneLink } from "@/components/PhoneLink";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-heading text-xl font-bold">{SITE.name}</p>
          <p className="mt-2 text-sm text-white/75">{SITE.tagline}</p>
          <p className="mt-4 text-sm leading-6 text-white/85">
            {SITE.addressLine}
            <br />
            {SITE.cityStateZip}
          </p>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-amber">
            Contact
          </p>
          <p className="mt-3">
            <PhoneLink className="tap-target inline-flex items-center text-base font-semibold text-white hover:text-amber">
              {SITE.phoneDisplay}
            </PhoneLink>
          </p>
          <p className="mt-2">
            <a
              href={`mailto:${SITE.email}`}
              className="tap-target inline-flex items-center text-sm text-white/85 hover:text-amber"
            >
              {SITE.email}
            </a>
          </p>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-amber">
            Pages
          </p>
          <ul className="mt-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-target inline-flex items-center text-sm text-white/85 hover:text-amber"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4">
        <p className="mx-auto max-w-6xl text-sm leading-6 text-white/75">
          {SITE.footerDisclaimer}
        </p>
      </div>
    </footer>
  );
}
