"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Research", href: "/research" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md shadow-amber-900/10"
          : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7B3612] text-white font-bold text-lg select-none shadow-sm transition-transform group-hover:scale-105">
            R
          </div>
          <div className="leading-tight">
            <p className="text-[#7B3612] font-bold text-lg tracking-wide group-hover:text-[#F5C518] transition-colors">
              RETAR
            </p>
            <p className="text-xs text-gray-400 leading-none hidden sm:block">
              Rehoboth Edutech &amp; Research
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-[#7B3612] hover:bg-amber-50 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/donate"
            className="ml-4 px-5 py-2.5 rounded-full bg-[#F5C518] text-[#2C0F03] text-sm font-bold hover:bg-[#D4A017] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            Donate
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-md hover:bg-amber-50 transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-[#7B3612] rounded transition-transform duration-200 ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#7B3612] rounded transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#7B3612] rounded transition-transform duration-200 ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="lg:hidden bg-white border-t border-amber-100 px-6 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-medium text-gray-700 hover:text-[#7B3612] border-b border-amber-50 last:border-0 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/donate"
            onClick={() => setMenuOpen(false)}
            className="mt-4 block w-full text-center px-5 py-3 rounded-full bg-[#F5C518] text-[#2C0F03] text-sm font-bold hover:bg-[#D4A017] transition-colors"
          >
            Donate
          </Link>
        </nav>
      )}
    </header>
  );
}
