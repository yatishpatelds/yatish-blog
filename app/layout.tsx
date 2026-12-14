import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { Nav } from "@/components/nav";
import { absolute, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter.woff2", weight: "400 600", variable: "--font-inter" });
const grotesk = localFont({ src: "./fonts/space-grotesk.woff2", weight: "500 700", variable: "--font-grotesk" });
const mono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "400 500", variable: "--font-mono", preload: false });

export const metadata = pageMetadata({});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <nav className="wrap" aria-label="Main">
            <Link className="brand" href="/"><span className="mark" aria-hidden="true">YP</span>{site.name}</Link>
            <Nav email={site.email} />
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <span>© {new Date().getFullYear()} {site.name} · New Delhi</span>
            <div>
              <a href={site.linkedin}>LinkedIn</a>
              <a href={`mailto:${site.email}`}>Email</a>
              <a href={absolute("feed.xml")}>RSS</a>
              <Link href="/work/#resume">Résumé</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
