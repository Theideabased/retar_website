import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Research", href: "/research" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

const programs = [
  { label: "Digital Literacy", href: "/programs#digital-literacy" },
  { label: "STEM Outreach", href: "/programs#stem" },
  { label: "Scholarships", href: "/programs#scholarships" },
  { label: "Community Research", href: "/research" },
  { label: "Teacher Training", href: "/programs#teacher-training" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2C0F03] text-amber-100">
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* ── Brand column ── */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            {/* Logo badge – yellow accent */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5C518] text-[#2C0F03] font-extrabold text-lg shadow-lg">
              R
            </div>
            <div>
              <p className="text-white font-bold text-xl tracking-wide">RETAR</p>
              <p className="text-xs text-amber-200/50 leading-tight">
                Rehoboth Edutech &amp; Research
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-amber-100/60">
            Driving equitable education, technology access, and evidence-based
            research across underserved communities in Nigeria and beyond.
          </p>

          {/* Social links */}
          <div className="mt-6 flex gap-3">
            {[
              { label: "Twitter / X", href: "#", icon: "𝕏" },
              { label: "LinkedIn", href: "#", icon: "in" },
              { label: "Facebook", href: "#", icon: "f" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-100/20 text-xs font-semibold text-amber-200/70 hover:border-[#F5C518] hover:text-[#F5C518] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ── Quick Links – YELLOW heading ── */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-[#F5C518]">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-amber-100/60 hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Programs – YELLOW heading ── */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-[#F5C518]">
            Programs
          </h3>
          <ul className="space-y-2.5">
            {programs.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="text-sm text-amber-100/60 hover:text-white transition-colors"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Contact – white/subtle heading ── */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-white/70">
            Contact Us
          </h3>
          <address className="not-italic space-y-2.5 text-sm text-amber-100/60">
            <p className="flex items-center gap-2">
              <span>📧</span> info@retar.org
            </p>
            <p className="flex items-center gap-2">
              <span>📞</span> +234 000 000 0000
            </p>
            <p className="flex items-center gap-2">
              <span>📍</span> Nigeria
            </p>
          </address>
          <Link
            href="/donate"
            className="mt-7 inline-block px-6 py-2.5 rounded-full bg-[#F5C518] text-[#2C0F03] text-sm font-bold hover:bg-[#D4A017] transition-colors shadow-md"
          >
            Donate Now
          </Link>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-amber-100/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-amber-100/30">
          <p>© {year} RETAR – Rehoboth Edutech and Research. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-amber-100/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-amber-100/70 transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}