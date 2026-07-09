"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/concepts", label: "Concepts" },
  { href: "/curricula/new", label: "New Engagement" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 text-sm font-medium">
      {links.map((link) => {
        const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              active
                ? "rounded-full bg-primary text-primary-foreground px-4 py-1.5 shadow-sm"
                : "rounded-full px-4 py-1.5 text-ink-soft hover:bg-cream-soft hover:text-ink transition-colors"
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
