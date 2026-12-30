import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

type PhoneLinkProps = {
  className?: string;
  children?: ReactNode;
  "aria-label"?: string;
};

export function PhoneLink({ className, children, "aria-label": ariaLabel }: PhoneLinkProps) {
  return (
    <a href={`tel:${SITE.phoneTel}`} className={className} aria-label={ariaLabel}>
      {children ?? SITE.phoneDisplay}
    </a>
  );
}
