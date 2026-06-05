"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────────
   Utility: count-up hook
───────────────────────────────────────────── */
function useCountUp(target: number, duration = 2000, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return count;
}

/* ─────────────────────────────────────────────
   Utility: IntersectionObserver hook
───────────────────────────────────────────── */
function useInView(threshold = 0.25) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─────────────────────────────────────────────
   Stats Section (animated counters)
───────────────────────────────────────────── */
function StatsSection() {
  const { ref, inView } = useInView(0.3);
  const students     = useCountUp(5000, 2200, inView);
  const communities  = useCountUp(120,  2000, inView);
  const programs     = useCountUp(18,   1800, inView);
  const researchers  = useCountUp(40,   1800, inView);

  const stats = [
    { value: students,    suffix: "+", label: "Students Reached",    icon: "🎓" },
    { value: communities, suffix: "+", label: "Communities Served",  icon: "🏘️" },
    { value: programs,    suffix: "",  label: "Active Programs",     icon: "📋" },
    { value: researchers, suffix: "+", label: "Researchers & Staff", icon: "🔬" },
  ];

  return (
    <section className="py-20 bg-white">
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-extrabold text-[#7B3612]">Our Impact in Numbers</h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            Every number represents a life changed, a community uplifted, and a future transformed.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col items-center p-7 rounded-2xl bg-[#FFF8F0] border border-amber-100 text-center shadow-sm transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <span className="text-3xl mb-2">{s.icon}</span>
              <span className="text-5xl font-extrabold text-[#7B3612] tabular-nums leading-none">
                {s.value.toLocaleString()}{s.suffix}
              </span>
              <span className="mt-2 text-sm font-medium text-gray-500">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Program cards data
───────────────────────────────────────────── */
const programCards = [
  {
    title: "Digital Literacy",
    desc:  "Equipping underserved youth and adults with essential digital skills — from basic computer use to coding and online safety.",
    img:   "https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?auto=format&fit=crop&w=700&q=80",
    icon:  "💻",
    href:  "/programs#digital-literacy",
  },
  {
    title: "STEM Outreach",
    desc:  "Hands-on science, technology, engineering, and mathematics workshops igniting curiosity and critical thinking in young learners.",
    img:   "https://images.unsplash.com/photo-1532094349884-543ad9eb9d73?auto=format&fit=crop&w=700&q=80",
    icon:  "🔬",
    href:  "/programs#stem",
  },
  {
    title: "Community Research",
    desc:  "Evidence-based research identifying gaps in education and technology access, driving data-informed policy advocacy.",
    img:   "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=700&q=80",
    icon:  "📚",
    href:  "/research",
  },
];

/* ─────────────────────────────────────────────
   Home Page
───────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Unsplash background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        {/* Dark overlay – brown gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2C0F03]/88 via-[#4A1F08]/75 to-[#1a0a02]/85" />

        {/* Decorative glowing blobs */}
        <div className="absolute top-16 right-16 h-72 w-72 rounded-full bg-[#F5C518]/10 blur-3xl animate-fade-in delay-700 pointer-events-none" />
        <div className="absolute bottom-24 left-10 h-56 w-56 rounded-full bg-[#F5C518]/10 blur-3xl animate-fade-in delay-800 pointer-events-none" />

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#F5C518]/20 border border-[#F5C518]/40 text-[#F5C518] text-sm font-semibold mb-8 animate-fade-up">
            <span className="h-2 w-2 rounded-full bg-[#F5C518] animate-pulse" />
            Empowering Communities Since 2018
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 animate-fade-up delay-200">
            Education &amp; Technology<br />
            <span className="text-[#F5C518]">for Every Community</span>
          </h1>

          <p className="text-xl text-amber-100/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-300">
            RETAR drives equitable access to quality education, technology, and
            evidence-based research across underserved communities in Nigeria and beyond.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-400">
            <Link
              href="/programs"
              className="px-8 py-4 rounded-full bg-[#F5C518] text-[#2C0F03] font-bold text-lg hover:bg-[#D4A017] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Explore Our Programs
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 rounded-full border-2 border-white/40 text-white font-semibold text-lg hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Learn More
            </Link>
          </div>

          {/* Scroll hint */}
          <div className="mt-24 flex flex-col items-center gap-2 animate-fade-up delay-600">
            <span className="text-amber-100/40 text-xs uppercase tracking-widest">Scroll to explore</span>
            <div className="h-10 w-6 rounded-full border-2 border-amber-100/30 flex items-start justify-center pt-1.5">
              <div className="h-2 w-1 rounded-full bg-[#F5C518] animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS (client-side animated counters)
      ══════════════════════════════════════ */}
      <StatsSection />

      {/* ══════════════════════════════════════
          MISSION – split layout
      ══════════════════════════════════════ */}
      <section className="py-24 bg-[#FFF8F0]">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative animate-slide-left">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=80"
                alt="Community members learning together"
                loading="lazy"
                className="w-full h-[480px] object-cover"
              />
            </div>
            {/* floating badge – yellow */}
            <div className="absolute -bottom-6 -right-6 bg-[#F5C518] text-[#2C0F03] rounded-2xl px-6 py-4 shadow-xl animate-float">
              <p className="text-3xl font-extrabold leading-none">8+</p>
              <p className="text-sm font-bold mt-0.5">Years of Impact</p>
            </div>
            {/* floating badge – white */}
            <div className="absolute -top-5 -left-5 bg-white border border-amber-100 rounded-2xl px-5 py-3 shadow-lg animate-float delay-400">
              <p className="text-2xl leading-none">🏆</p>
              <p className="text-sm font-semibold text-gray-700 mt-1">Award-winning NGO</p>
            </div>
          </div>

          {/* Text side */}
          <div className="animate-slide-right">
            <span className="text-[#F5C518] font-bold uppercase tracking-widest text-sm">Our Mission</span>
            <h2 className="mt-3 text-4xl font-extrabold text-[#7B3612] leading-tight">
              Bridging the Gap Between<br />Education &amp; Opportunity
            </h2>
            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              RETAR – Rehoboth Edutech and Research – is a non-governmental organisation dedicated to
              breaking down barriers to quality education and technology access for underserved
              communities across Nigeria.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Free digital skills training for youth and adults",
                "STEM workshops in rural and peri-urban schools",
                "Scholarships for outstanding students in need",
                "Research reports informing government policy",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#F5C518] flex items-center justify-center text-[#2C0F03] font-extrabold text-xs mt-0.5">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="px-6 py-3 rounded-full bg-[#7B3612] text-white font-semibold hover:bg-[#4A1F08] transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/get-involved"
                className="px-6 py-3 rounded-full border-2 border-[#7B3612] text-[#7B3612] font-semibold hover:bg-amber-50 transition-colors"
              >
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROGRAMS – card grid
      ══════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14 animate-fade-up">
            <span className="text-[#F5C518] font-bold uppercase tracking-widest text-sm">What We Do</span>
            <h2 className="mt-3 text-4xl font-extrabold text-[#7B3612]">Our Core Programs</h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Three pillars of change — bringing education, technology, and research to those who need it most.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programCards.map((p, i) => (
              <div
                key={p.title}
                className="group rounded-2xl overflow-hidden border border-amber-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 animate-fade-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {/* Card image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C0F03]/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-3xl drop-shadow">{p.icon}</span>
                </div>

                {/* Card body */}
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-[#7B3612] mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1 mt-5 text-sm font-bold text-[#7B3612] hover:text-[#F5C518] transition-colors"
                  >
                    Learn more <span className="transition-transform group-hover:translate-x-1 inline-block">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/programs"
              className="inline-block px-8 py-3.5 rounded-full bg-[#7B3612] text-white font-bold hover:bg-[#4A1F08] transition-colors shadow-md"
            >
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIAL – dark brown bg
      ══════════════════════════════════════ */}
      <section className="py-24 bg-[#2C0F03] relative overflow-hidden">
        <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-[#F5C518]/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-[#F5C518]/8 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-3xl px-6 text-center animate-fade-up">
          {/* Large decorative quote mark */}
          <div className="text-7xl text-[#F5C518]/60 font-serif leading-none mb-4 select-none">"</div>
          <blockquote className="text-2xl sm:text-3xl font-medium text-white leading-relaxed">
            RETAR&apos;s digital literacy program changed my life. I went from not knowing how to use a
            computer to running my own online business within six months.
          </blockquote>
          <div className="mt-10 flex flex-col items-center gap-1">
            <div className="h-13 w-13 rounded-full bg-[#F5C518] flex items-center justify-center text-[#2C0F03] font-extrabold text-lg w-14 h-14">
              AO
            </div>
            <p className="font-bold text-white mt-3 text-lg">Amara O.</p>
            <p className="text-amber-200/50 text-sm">Program Graduate, Lagos</p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          GET INVOLVED – split layout
      ══════════════════════════════════════ */}
      <section className="py-24 bg-[#FFF8F0]">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <div className="animate-slide-left">
            <span className="text-[#F5C518] font-bold uppercase tracking-widest text-sm">Get Involved</span>
            <h2 className="mt-3 text-4xl font-extrabold text-[#7B3612]">Be Part of the Change</h2>
            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              Whether you&apos;re an individual, corporate organisation, or researcher — there&apos;s a meaningful
              role for you in RETAR&apos;s mission. Every contribution counts.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: "💛", title: "Donate",    desc: "Fund a child's education" },
                { icon: "🤝", title: "Volunteer", desc: "Share your skills" },
                { icon: "🏢", title: "Partner",   desc: "Corporate collaboration" },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-xl bg-white border border-amber-100 text-center shadow-sm">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="font-bold text-[#7B3612] text-sm">{item.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/donate"
                className="px-7 py-3.5 rounded-full bg-[#F5C518] text-[#2C0F03] font-bold hover:bg-[#D4A017] transition-colors shadow-md hover:-translate-y-0.5 hover:shadow-lg"
              >
                Donate Now
              </Link>
              <Link
                href="/get-involved"
                className="px-7 py-3.5 rounded-full bg-[#7B3612] text-white font-semibold hover:bg-[#4A1F08] transition-colors"
              >
                Get Involved
              </Link>
            </div>
          </div>

          {/* Image side */}
          <div className="relative animate-slide-right">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80"
                alt="Volunteers working together"
                loading="lazy"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#7B3612] text-white rounded-2xl px-6 py-4 shadow-xl animate-float">
              <p className="text-3xl font-extrabold leading-none">120+</p>
              <p className="text-sm font-semibold text-amber-200 mt-0.5">Active Volunteers</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          NEWSLETTER – brown gradient
      ══════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-r from-[#4A1F08] to-[#7B3612]">
        <div className="mx-auto max-w-2xl px-6 text-center animate-fade-up">
          <h2 className="text-3xl font-extrabold text-white mb-3">Stay Informed</h2>
          <p className="text-amber-200/70 mb-8 text-lg">
            Subscribe to our newsletter for updates on programs, research, and impact stories.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 justify-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 max-w-sm px-5 py-3.5 rounded-full bg-white/10 border border-white/25 text-white placeholder:text-amber-200/50 focus:outline-none focus:border-[#F5C518] transition-colors"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-[#F5C518] text-[#2C0F03] font-bold hover:bg-[#D4A017] transition-colors whitespace-nowrap shadow-lg hover:-translate-y-0.5 hover:shadow-xl"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
