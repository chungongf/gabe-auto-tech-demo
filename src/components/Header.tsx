"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PhoneLink } from "@/components/PhoneLink";
import { NAV_LINKS, SITE } from "@/lib/site";

function normalizePath(path: string): string {
  if (!path) return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function Header() {
  const pathname = normalizePath(usePathname() || "/");
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="tap-target flex min-w-0 flex-col justify-center">
          <span className="font-heading text-lg font-bold tracking-tight sm:text-xl">
            {SITE.name}
          </span>
          <span className="truncate text-xs text-white/70">Apopka, FL</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = normalizePath(link.href) === pathname;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`tap-target inline-flex items-center rounded-md px-3 text-sm font-medium ${
                  active ? "bg-white/10 text-amber" : "text-white/85 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <PhoneLink
            className="tap-target inline-flex items-center rounded-md bg-signal px-3 text-sm font-semibold text-white hover:bg-signal-hover"
            aria-label={`Call ${SITE.phoneDisplay}`}
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{`Call ${SITE.phoneDisplay}`}</span>
          </PhoneLink>
          <button
            type="button"
            className="tap-target inline-flex items-center justify-center rounded-md border border-white/20 px-3 text-sm font-semibold md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-target flex items-center rounded-md px-3 text-base font-medium text-white hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
