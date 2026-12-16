"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Only used by the standalone web build. The native SDK supplies these controls on device.
export function Root({ children, className }: {
  children: ReactNode;
  className: string;
  navigationStyle: "app";
}) {
  return <nav className={className} aria-label="Main">{children}</nav>;
}

export function Tab({ href, className, icon, children, "aria-label": label }: {
  href: string;
  className: string;
  icon: ReactNode;
  children: ReactNode;
  "aria-label": string;
}) {
  const active = usePathname() === href;
  return (
    <Link href={href} className={className} aria-label={label} aria-current={active ? "page" : undefined}>
      {icon}{children}
    </Link>
  );
}
