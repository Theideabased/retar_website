import Link from "next/link";
import ResourceGrid from "@/components/ResourceGrid";
import CommunityCards from "@/components/CommunityCards";
import { resumeBuilderUrl } from "@/lib/retar";

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="hero-photo" aria-hidden="true" />
      <div className="site-container relative z-10 py-24 sm:py-32">
        <p className="eyebrow text-retar-yellow">Learn. Prepare. Move forward.</p>
        <h1>More skills.<br />More possibilities.<br /><span>Your next step starts here.</span></h1>
        <p className="hero-copy">Education opens doors. Retar connects learning, career tools, and opportunities to help you take the next step with confidence.</p>
        <div className="flex flex-wrap gap-4 mt-9"><Link href="/explore" className="button button-gold">Explore Retar <span aria-hidden="true">→</span></Link><a href={resumeBuilderUrl} className="button button-outline-light" target="_blank" rel="noopener noreferrer">Build your CV ↗<span className="sr-only"> (opens Manta Jobs in a new tab)</span></a></div>
        <p className="mt-8 text-sm text-amber-100">Rehoboth Edutech &amp; Research · Nigeria</p>
      </div>
    </section>
    <section aria-label="Our learning community" className="stats-strip"><div className="site-container grid gap-8 sm:grid-cols-3"><div><strong>300+</strong><span>Active learners</span></div><div><strong>30+</strong><span>Trainings</span></div><p>A growing community.<br /><b>A shared commitment to learning.</b></p></div></section>
    <section className="section-space"><div className="site-container"><div className="section-heading"><div><p className="eyebrow">Your next step</p><h2>What would you like to do?</h2></div><Link href="/explore" className="text-link">Explore all pages →</Link></div><p className="section-copy mb-9">Build your resume today, explore our learning focus, and discover the opportunities we’re bringing to Retar.</p><ResourceGrid compact /></div></section>
    <section id="mission" className="section-space bg-retar-cream"><div className="site-container grid items-center gap-12 lg:grid-cols-2"><div><p className="eyebrow">Why Retar exists</p><h2>Learning should lead<br />to opportunity.</h2><p className="section-copy mt-6">Rehoboth Edutech and Research brings education, technology, and research together to support learners and communities in Nigeria and beyond.</p><p className="section-copy mt-4">Our focus is practical: help people develop useful skills, communicate what they can do, and prepare for their next opportunity.</p><Link href="/about" className="text-link mt-6">Get to know Retar →</Link></div><div className="journey-panel"><p className="eyebrow">A path you can build on</p>{[{ n: "01", title: "Learn something useful", text: "Build a foundation through digital skills and practical training." }, { n: "02", title: "Show what you can do", text: "Turn your learning and experience into a clear, focused CV." }, { n: "03", title: "Take your next step", text: "Prepare for grants, scholarships, and career opportunities." }].map((step) => <div className="journey-step" key={step.n}><span aria-hidden="true">{step.n}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div></div></section>
    <section className="section-space"><div className="site-container"><div className="section-heading"><div><p className="eyebrow">Grow with others</p><h2>Stay close to the community.</h2></div><Link href="/community" className="text-link">Our community →</Link></div><p className="section-copy mb-9">We’re building more ways to share knowledge, keep in touch, and learn together.</p><CommunityCards /></div></section>
    <section className="grant-banner"><div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="eyebrow text-retar-yellow">On the horizon</p><h2>Good ideas deserve a chance.</h2><p>Grant discovery and grant updates are coming to Retar. Start preparing today.</p></div><Link href="/grants" className="button button-gold shrink-0">Explore grants →</Link></div></section>
  </>;
}
