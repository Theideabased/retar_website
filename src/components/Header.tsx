"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { resumeBuilderUrl } from "@/lib/retar";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Training", href: "/programs" },
  { label: "Explore", href: "/explore" },
  { label: "Grants", href: "/grants" },
  { label: "Community", href: "/community" },
];
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen]);
  return <header className="site-header"><div className="site-container header-content">
    <Link href="/" className="brand" onClick={() => setMenuOpen(false)} aria-label="Retar home"><Image src="/retar-logo.jpeg" alt="" width={540} height={540} sizes="(max-width: 639px) 56px, 64px" className="brand-logo" preload /><span><b>RETAR</b><small>Rehoboth Edutech &amp; Research</small></span></Link>
    <nav aria-label="Main navigation" className="desktop-nav">{navLinks.map((link) => <Link href={link.href} key={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}<a className="button button-gold" href={resumeBuilderUrl} target="_blank" rel="noopener noreferrer">Build CV ↗<span className="sr-only"> (opens Manta Jobs in a new tab)</span></a></nav>
    <button ref={trigger} className="mobile-trigger" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close ✕" : "Menu ☰"}</button>
  </div><nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav" hidden={!menuOpen}>{navLinks.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setMenuOpen(false)}>{link.label}</Link>)}<a href={resumeBuilderUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Build your CV ↗<span className="sr-only"> (opens Manta Jobs in a new tab)</span></a></nav></header>;
}
