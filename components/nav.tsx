"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/blog/", label: "Blog" },
  { href: "/work/", label: "Work" },
  { href: "/work/#resume", label: "Résumé" },
];

export function Nav({ email }: { email: string }) {
  const path = usePathname().replace(/\/*$/, "/");
  const current = (href: string) => {
    if (path === href) return "page";
    return href !== "/" && path.startsWith(href) ? "true" : undefined;
  };
  return (
    <div className="links">
      {LINKS.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={current(href)}>{label}</Link>
      ))}
      <a className="contact" href={`mailto:${email}`}>Get in touch</a>
    </div>
  );
}
